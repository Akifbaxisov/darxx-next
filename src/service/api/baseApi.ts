'use client';

import { createApi, fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { logout, setAccessToken } from '@/store/features/userSlice';
import token from '@/lib/token';
import { REFRESH_TOKEN_KEY } from '@/lib/constants/keys';
import { TTokenResponse } from '@/types';
import { RootState } from '@/store';

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

// Mutex to avoid race conditions
const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: (headers, { getState }) => {
    const tokenValue = (getState() as RootState).userState.token;
    if (tokenValue) {
      headers.set('authorization', `Bearer ${tokenValue}`);
    }
    return headers;
  },
});

const customFetchBaseQuery = async (args: any, api: any, extraOptions: any) => {
  // wait if mutex is locked
  await mutex.waitForUnlock();

  // First attempt
  let result = await baseQuery(args, api, extraOptions);
  const refreshToken = token.getToken(REFRESH_TOKEN_KEY);

  // If 401 and refresh token exists
  if (result.error && (result.error as FetchBaseQueryError).status === 401 && refreshToken) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const refreshResult = await baseQuery(
          {
            url: `/api/v1/client/Auth/RefreshTokenLoginAsync?refreshToken=${encodeURIComponent(
              refreshToken
            )}`,
            method: 'GET',
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          },
          api,
          extraOptions
        );

        if (refreshResult.data) {
          const data = refreshResult.data as TTokenResponse;
          api.dispatch(setAccessToken(data.accessToken));
          token.setToken(REFRESH_TOKEN_KEY, data.refreshToken);

          // Retry original request
          result = await baseQuery(args, api, extraOptions);
        } else {
          api.dispatch(logout());
        }
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: customFetchBaseQuery,
  endpoints: () => ({}),
});
