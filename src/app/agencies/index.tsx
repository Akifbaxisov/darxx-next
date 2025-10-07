'use client';

import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useTranslation } from 'react-i18next';

import AgencyCard from '@/components/agencies-components/agency-card';
import { DarxApplicationDtOsIdentityDtOsAdminAgencyUserGetDto, useGetApiV1ClientAgenciesQuery } from '@/service/api/allApis';
import { useLanguage } from '@/hooks/use-language';
import SEO from '@/components/common/seo';

const AgenciesPage = () => {
    const { t } = useTranslation();
    const { selectedLanguageId } = useLanguage();

    const languageMap: Record<string, string> = {
        '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
        '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
        '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
    };

    const lang = selectedLanguageId && languageMap[selectedLanguageId] ? languageMap[selectedLanguageId] : 'en';

    const [items, setItems] = useState<DarxApplicationDtOsIdentityDtOsAdminAgencyUserGetDto[]>([]);
    const [paginationData, setPaginationData] = useState({ pageNumber: 1, pageSize: 10, isPaginated: true });

    const { data, isLoading } = useGetApiV1ClientAgenciesQuery(paginationData);

    const hasMore = Boolean(data?.totalPages && data?.pageNumber && data.totalPages > data.pageNumber);

    function fetchMoreData() {
        if (hasMore) {
            const nextPage = (data?.pageNumber ?? 0) + 1;
            setPaginationData(prev => ({ ...prev, pageNumber: nextPage }));
        }
    }

    useEffect(() => {
        if (data && data.items) {
            setItems([...items, ...data.items]);
        }
    }, [data]);

    return (
        <>
            <SEO
                title={t('general.agencies-list')}
                description={t('general.agencies-description')}
                url="https://darxx.az/agencies"
                image="https://darxx.az/logo.png"
                lang={lang}
            />

            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="relative z-[1]">
                <h1 className="text-brend text-3xl font-bold text-center">{t('general.agencies-list')}</h1>

                {isLoading && <Loader />}

                <InfiniteScroll
                    dataLength={items.length}
                    next={fetchMoreData}
                    hasMore={hasMore}
                    loader={<Loader />}
                    scrollThreshold={0.6}
                >
                    <div className="mt-10 md:my-20 grid grid-cols-1 md:grid-cols-2 gap-5 container md:w-[925px] lg:w-[1240px] mx-auto">
                        {items.map(item => (
                            <AgencyCard key={item.id} agency={item} />
                        ))}
                    </div>
                </InfiniteScroll>
            </div>
        </>
    );
};

function Loader() {
    return (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 container md:w-[925px] lg:w-[1240px] mx-auto">
            <AgencyCard.Skeleton />
            <AgencyCard.Skeleton />
        </div>
    );
}

export default AgenciesPage;


