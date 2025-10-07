'use client';

import AdvertCard from '@/components/common/advert-card';
import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import AdvertWrapper from '@/layout/advert-wrapper';
import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientAdsQuery,
} from '@/service/api/allApis';

const AgencyAdvertList = () => {
    const { t } = useTranslation();
    const searchParams = useSearchParams();
    const router = useRouter();
    const agencyId = searchParams?.get('id') ?? '';

    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);

    const { data, isLoading, status } = useGetApiV1ClientAdsQuery({
        ...pagination,
        agencyId,
    });

    const getNextPage = () => {
        setPagination((prev) => ({ ...prev, pageNumber: prev.pageNumber + 1 }));
    };

    const hasMore = !!(
        data &&
        data.totalPages &&
        data.pageNumber &&
        data.totalPages > data.pageNumber
    );

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const newItems = data.items ?? [];
            setItems((prev) => (pagination.pageNumber > 1 ? [...prev, ...newItems] : newItems));
        }
    }, [status, data, pagination.pageNumber]);

    if (!items.length) return null;

    return (
        <div className="mt-20">
            <h2 className="mb-8 text-brend text-center text-[32px] leading-[44px] font-bold tracking-[3.84px]">
                {t('general.agency-adverts')}
            </h2>
            <InfiniteScroll
                dataLength={items.length}
                next={getNextPage}
                hasMore={hasMore}
                loader={<Spinner size={40} color="rgb(177,146,76)" className="mt-6 mx-auto" />}
            >
                <AdvertWrapper>
                    <RenderIf condition={isLoading}>
                        {[...Array(9)].map((_, index) => (
                            <AdvertCard.Skeleton key={index} />
                        ))}
                    </RenderIf>
                    <RenderIf condition={!isLoading}>
                        {items.map((advert) => (
                            <AdvertCard key={advert.id} advert={advert} />
                        ))}
                    </RenderIf>
                </AdvertWrapper>
            </InfiniteScroll>
        </div>
    );
};

export default AgencyAdvertList;
