'use client';

import { create } from 'zustand';
import { useEffect } from 'react';

export interface LanguageStore {
    selectedLanguageId: string | null;
    selectedLanguageCode: string | null;
    onLanguageIdChange: (languageId: string | null, languageCode: string | null) => void;
}

export const useLanguage = create<LanguageStore>((set) => ({
    selectedLanguageId: null,
    selectedLanguageCode: null,
    onLanguageIdChange: (languageId, languageCode) =>
        set({ selectedLanguageId: languageId, selectedLanguageCode: languageCode }),
}));

export const useLanguageInit = () => {
    const onLanguageIdChange = useLanguage((state) => state.onLanguageIdChange);

    useEffect(() => {
        const savedLangCode = localStorage.getItem('langCode');
        const savedLangId = localStorage.getItem('langId');

        if (savedLangCode && savedLangId) {
            onLanguageIdChange(savedLangId, savedLangCode);
        }
    }, [onLanguageIdChange]);
};
