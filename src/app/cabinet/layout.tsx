'use client';

import React, { useEffect } from 'react';
import { ProfileProvider } from './context/page';
import ProfileNavigation from '@/layout/cabinet-navigation';
import { useMobileTab } from '@/hooks/use-mobile-tab';

interface CabinetLayoutProps {
    children: React.ReactNode;
}

const CabinetLayout = ({ children }: CabinetLayoutProps) => {
    const { onTabChange } = useMobileTab();

    useEffect(() => {
        onTabChange('login');
    }, [onTabChange]);

    return (
        <ProfileProvider>
            {/* Background */}
            <div className="absolute top-0 left-0 w-full h-[900px] bg-home"></div>

            {/* Main Container */}
            <div className="w-full px-3 sm:px-5 md:px-0 md:w-[925px] lg:w-[1240px] md:mx-auto z-[1] relative">
                <div className="flex flex-col md:flex-row gap-x-5">
                    {/* Navigation */}
                    <div className="md:w-[295px]">
                        <ProfileNavigation />
                    </div>

                    {/* Content */}
                    <div className="md:w-[calc(100%-315px)]">
                        {children}
                    </div>
                </div>
            </div>
        </ProfileProvider>
    );
};

export default CabinetLayout;
