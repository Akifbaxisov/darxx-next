'use client';

import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import { selectUser } from '@/store/features/userSlice';
import CabinetLayout from '../layout';
import AdvertCard from '@/components/common/advert-card';
import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientUserFavoritesGetUserFavoritesQuery,
} from '@/service/api/allApis';
import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';

export default function BookmarkPage() {
    const { t } = useTranslation();
    const { user } = useSelector(selectUser);
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);

    const { data, isLoading, status } = useGetApiV1ClientUserFavoritesGetUserFavoritesQuery(
        pagination,
        {
            skip: !user,
            refetchOnMountOrArgChange: true,
        },
    );

    const loading = isLoading;

    const getNextPage = () => {
        setPagination((prev) => ({ ...prev, pageNumber: prev.pageNumber + 1 }));
    };

    const hasMore =
        !!data && !!data.totalPages && !!data.pageNumber && data.totalPages > data.pageNumber;

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const newItems = data.items ?? [];
            setItems((prev) => (pagination.pageNumber > 1 ? [...prev, ...newItems] : newItems));
        }
    }, [status, data]);

    return (
        <CabinetLayout>
            <InfiniteScroll
                dataLength={items.length}
                next={getNextPage}
                hasMore={hasMore}
                loader={<Spinner size={40} color="rgb(177,146,76)" className="mt-6 mx-auto" />}
                className="overflow-visible mt-6"
            >
                <div className="w-full grid grid-cols-2 lg:grid-cols-3 gap-x-2 sm:gap-x-4 gap-y-5 md:gap-x-3">
                    <RenderIf condition={loading}>
                        {[...Array(6)].map((_, index) => (
                            <AdvertCard.Skeleton key={index} />
                        ))}
                    </RenderIf>

                    <RenderIf condition={!loading}>
                        {items.map((advert) => (
                            <AdvertCard key={advert.id} advert={advert} />
                        ))}
                    </RenderIf>
                </div>
            </InfiniteScroll>

            <RenderIf condition={!loading && !items.length}>
                <p className="w-full text-center pt-12 text-3xl text-muted-foreground">
                    {t('cabinet.no-adverts-found')}
                </p>
            </RenderIf>
        </CabinetLayout>
    );
}
