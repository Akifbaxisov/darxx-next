'use client';

import React, { useEffect, useState } from 'react';
import {
    DarxApplicationDtOsResidentialComplexDtOsResidentialComplexGetAllDto,
    useGetApiV1ClientResidentialComplexesQuery,
} from '@/service/api/allApis';
import ComplexCard from '@/components/residential-complex-components/complex-card';
import { t } from 'i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import SEO from '@/components/common/seo';
import { useLanguage } from '@/hooks/use-language';

const ResidentialComplexesPage = () => {
    const [items, setItems] = useState<
        DarxApplicationDtOsResidentialComplexDtOsResidentialComplexGetAllDto[]
    >([]);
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

    const [paginationData, setPaginationData] = useState({
        pageNumber: 1,
        pageSize: 10,
        isPaginated: true,
    });

    const { data, isLoading } = useGetApiV1ClientResidentialComplexesQuery(paginationData, {
        refetchOnMountOrArgChange: true,
    });

    const hasMore =
        !!data && !!data.totalPages && !!data.pageNumber && data.totalPages > data.pageNumber;

    function fetchMoreData() {
        if (hasMore) {
            const nextPage = (data.pageNumber ?? 0) + 1;
            setPaginationData({
                ...paginationData,
                pageNumber: nextPage,
            });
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
                title={t('general.residential-complexes')}
                description={t('general.residential-complexes-description')}
                url="https://darxx.az/residential-complexes"
                image={items[0]?.logoImage ? items[0].logoImage : '/logo.png'}
                lang={lang}
            />
            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="z-[1] relative">
                <h1 className="text-brend text-xl md:text-3xl font-bold text-center">
                    {t('general.residential-complexes')}
                </h1>
                {isLoading && <Loader />}
                <InfiniteScroll
                    dataLength={items.length ?? 0}
                    next={fetchMoreData}
                    hasMore={hasMore}
                    loader={<Loader />}
                    scrollThreshold={0.6}
                >
                    <div className="px-4 md:px-0 mt-5 md:mt-10 grid grid-cols-1 gap-10 container md:w-[925px] lg:w-[1240px] mx-auto pb-6">
                        {items.map((item) => (
                            <ComplexCard key={item.id} item={item} />
                        ))}
                    </div>
                </InfiniteScroll>
            </div>
        </>
    );
};

function Loader() {
    return (
        <div className="flex flex-col gap-10 md:w-[925px] lg:w-[1240px] mx-auto mt-10">
            <ComplexCard.Skeleton />
            <ComplexCard.Skeleton />
        </div>
    );
}

export default ResidentialComplexesPage;




