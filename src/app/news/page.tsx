'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { useGetApiV1ClientBlogsQuery } from '@/service/api/allApis';
import BlogItem from '@/components/news-components/Item';
import { useLanguage } from '@/hooks/use-language';
import SEO from '@/components/common/seo';

const NewsPage = () => {
    const { t } = useTranslation();
    const { data, isLoading } = useGetApiV1ClientBlogsQuery({
        isPaginated: false,
    });
    const { selectedLanguageId } = useLanguage();

    const languageMap: Record<string, string> = {
        '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
        '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
        '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
    };

    const lang =
        selectedLanguageId && languageMap[selectedLanguageId]
            ? languageMap[selectedLanguageId]
            : 'en';

    return (
        <>
            <SEO
                title={t('general.news')}
                description={t('general.news-description')}
                url="https://darxx.az/news"
                image="https://darxx.az/logo.png"
                lang={lang}
            />
            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="z-[1] relative">
                <h1 className="text-brend text-xl md:text-3xl font-bold text-center">
                    {t('general.news')}
                </h1>
                <div className="container md:w-[925px] lg:w-[1240px] mx-auto grid md:grid-cols-2 gap-5 md:gap-y-9 mt-5 md:mt-9">
                    {data?.items?.map((item) => (
                        <BlogItem item={item} key={item.id} />
                    ))}
                    {isLoading &&
                        Array.from({ length: 3 }).map((_, idx) => <BlogItem.Skeleton key={idx} />)}
                </div>
            </div>
        </>
    );
};

export default NewsPage;
