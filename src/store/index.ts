import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import { allApis } from '@/service/api/allApis';
import userReducer from './features/userSlice';
import settingsReducer from './features/settingsSlice';
import bookmarsReducer from '@/store/features/bookmarksSlice';

export const store = configureStore({
    reducer: {
        [allApis.reducerPath]: allApis.reducer,
        userState: userReducer,
        settingsState: settingsReducer,
        bookmarksState: bookmarsReducer,
    },
    devTools: process.env.NODE_ENV === 'development',
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({}).concat([allApis.middleware]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
