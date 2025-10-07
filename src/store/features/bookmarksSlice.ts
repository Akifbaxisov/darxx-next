import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { allApis } from '@/service/api/allApis';

interface IBookmarksState {
  bookmarks: number[];
}

const getInitialBookmarks = (): number[] => {
  if (typeof window === 'undefined') return []; // SSR safe
  try {
    const stored = localStorage.getItem('bookmarks');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState: IBookmarksState = {
  bookmarks: getInitialBookmarks(),
};

export const bookmarksSlice = createSlice({
  name: 'bookmarksSlice',
  initialState,
  reducers: {
    addBookmark: (state, action: PayloadAction<number>) => {
      state.bookmarks.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
      }
    },
    removeBookmark: (state, action: PayloadAction<number>) => {
      state.bookmarks = state.bookmarks.filter(
        (bookmark) => bookmark !== action.payload,
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      allApis.endpoints.getApiV1ClientUserFavoritesGetUserFavoriteAdsIds.matchFulfilled,
      (state, action) => {
        const payload = action.payload as number[];
        state.bookmarks = payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
        }
      },
    );
  },
});

export default bookmarksSlice.reducer;

export const selectBookmarks = (state: { bookmarksState: IBookmarksState }) =>
  state.bookmarksState;

export const { addBookmark, removeBookmark } = bookmarksSlice.actions;
