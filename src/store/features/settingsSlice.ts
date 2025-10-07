import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { allApis } from '@/service/api/allApis';
import { SettingsItemKey } from '@/types';

interface ISettingsState {
  isFullPrice: boolean;
  printWithPhone: boolean;
  currency: {
    code: string;
    exchangeRate: string;
  };
  settings: {
    id?: string;
    key?: SettingsItemKey | null;
    value?: string;
  }[];
}

const getInitialCurrency = (): { code: string; exchangeRate: string } => {
  if (typeof window === 'undefined') {
    return { code: 'AZN', exchangeRate: '1' }; // default fallback
  }
  try {
    const stored = localStorage.getItem('currency');
    return stored ? JSON.parse(stored) : { code: 'AZN', exchangeRate: '1' };
  } catch {
    return { code: 'AZN', exchangeRate: '1' };
  }
};

const getInitialSettings = (): ISettingsState['settings'] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('settings');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState: ISettingsState = {
  isFullPrice: true,
  printWithPhone: false,
  currency: getInitialCurrency(),
  settings: getInitialSettings(),
};

export const settingsSlice = createSlice({
  name: 'settingsSlice',
  initialState,
  reducers: {
    setFullPrice: (state, action: PayloadAction<boolean>) => {
      state.isFullPrice = action.payload;
    },
    setCurrency: (
      state,
      action: PayloadAction<{
        code: string;
        exchangeRate: string;
      }>,
    ) => {
      state.currency = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('currency', JSON.stringify(action.payload));
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      allApis.endpoints.getApiV1ClientSettings.matchFulfilled,
      (state, action) => {
        const payload = action.payload.items;
        state.settings =
          (payload as {
            id?: string;
            key?: SettingsItemKey | null;
            value?: string;
          }[]) ?? [];
        if (typeof window !== 'undefined') {
          localStorage.setItem('settings', JSON.stringify(state.settings));
        }
      },
    );
  },
});

export default settingsSlice.reducer;

export const selectSettings = (state: { settingsState: ISettingsState }) =>
  state.settingsState;

export const { setFullPrice, setCurrency } = settingsSlice.actions;
