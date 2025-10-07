'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { TProfileTab } from '@/types';

interface ProfileContextType {
    activeTab: TProfileTab;
    setActiveTab: (tab: TProfileTab) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
    const [activeTab, setActiveTab] = useState<TProfileTab>('main');

    return (
        <ProfileContext.Provider value={{ activeTab, setActiveTab }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
}
