'use client';

import { LoadingOverlay } from '@/components/common/loading-overlay';
import {
  useGetApiV1ClientIdentityGetCurrentUserQuery,
  useGetApiV1ClientSettingsQuery,
  useGetApiV1ClientUserFavoritesGetUserFavoriteAdsIdsQuery,
} from '@/service/api/allApis';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/features/userSlice';
import { useEffect } from 'react';
import { paths } from '@/lib/constants/paths';
import { usePathname, useRouter } from 'next/navigation';

interface IAuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export const AuthGuard = ({ children, requireAuth }: IAuthGuardProps) => {
  const { user, token } = useSelector(selectUser);
  const router = useRouter();
  const pathname = usePathname();

  const { isFetching, isLoading, refetch, status } = useGetApiV1ClientIdentityGetCurrentUserQuery(
    undefined,
    {
      skip: !token,
    },
  );

  useGetApiV1ClientUserFavoritesGetUserFavoriteAdsIdsQuery(undefined, {
    skip: status !== 'fulfilled' || !user,
  });

  useGetApiV1ClientSettingsQuery(
    { isPagination: false },
    {
      skip: !!user && status !== 'fulfilled',
    },
  );

  const loading = isFetching || isLoading;

  useEffect(() => {
    if (token) refetch();
  }, [token]);

  useEffect(() => {
    if (pathname === paths.advert.create && status !== 'uninitialized') {
      refetch();
    }
  }, [pathname]);

  useEffect(() => {
    if (requireAuth && !loading && !user) {
      router.push(`/?require-auth=true`);
    }
  }, [requireAuth, loading, user]);

  if (loading) {
    return <LoadingOverlay />;
  }

  if (requireAuth && !user) {
    return null;
  }

  return <>{children}</>;
};

export default AuthGuard;
