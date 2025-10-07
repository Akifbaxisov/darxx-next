'use client';

import React, { useEffect } from 'react';
import { useMobileTab } from '@/hooks/use-mobile-tab';
import AdvertList from '@/components/agency-components/advert-list';

const BookmarksPage = () => {
    const { onTabChange } = useMobileTab();

    useEffect(() => {
        onTabChange('search');
    }, [onTabChange]);

    return (
        <div>
            <div className="absolute top-0 left-0 w-full h-[900px] bg-home-small md:bg-home" />
            <div className="w-full md:px-0 md:w-[925px] lg:w-[1240px] mx-auto z-[1] relative">
                <AdvertList />
            </div>
        </div>
    );
};

export default BookmarksPage;
