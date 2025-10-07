'use client';

import InfiniteScroll from 'react-infinite-scroll-component';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientUserFavoritesGetFavoritesQuery,
} from '@/service/api/allApis';
import AdvertCard from '@/components/common/advert-card';
import AdvertWrapper from '@/layout/advert-wrapper';
import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import { selectBookmarks } from '@/store/features/bookmarksSlice';

const AdvertList = () => {
    const { t } = useTranslation();
    const { bookmarks } = useSelector(selectBookmarks);
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);

    const { data: testData, isLoading, status } = useGetApiV1ClientUserFavoritesGetFavoritesQuery(
        {
            ...pagination,
            adsIds: bookmarks.join(','),
        },
        { skip: !bookmarks.length, refetchOnMountOrArgChange: true },
    );

    const data = testData as any;

    function getNextPage() {
        setPagination({ ...pagination, pageNumber: pagination.pageNumber + 1 });
    }

    const hasMore = !!(
        data &&
        data.totalPages &&
        data.pageNumber &&
        data?.totalPages > data?.pageNumber
    );

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const newItems = data?.items ?? [];
            setItems((prev) => (pagination.pageNumber > 1 ? [...prev, ...newItems] : newItems));
        }
    }, [status, data]);

    return (
        <div className="md:mt-6 w-full px-5 md:px-0 md:w-[925px] lg:w-[1240px] mx-auto z-[1] relative">
            <div className="mb-4 flex justify-between items-center md:min-h-[52px]">
                <p className="text-base md:text-2xl font-bold text-gray-800 w-fit">
                    {t('general.bookmarks')}{' '}
                    {data?.totalItems && (
                        <span className="text-white md:text-gray-500 font-semibold text-xs md:text-sm block">
                            {t('advert.list-count', { count: data?.totalItems })}
                        </span>
                    )}
                </p>
            </div>
            <InfiniteScroll
                dataLength={items.length}
                next={getNextPage}
                hasMore={hasMore}
                loader={<Spinner size={40} color="rgb(177,146,76)" className="mt-6 mx-auto" />}
                className="overflow-visible"
            >
                <AdvertWrapper>
                    <RenderIf condition={isLoading}>
                        {[...Array(8)].map((_, index) => (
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
            <RenderIf condition={!isLoading && !items.length}>
                <p className="w-full text-center pt-12 text-3xl text-muted-foreground">
                    {t('general.no-result')}
                </p>
            </RenderIf>
        </div>
    );
};

export default AdvertList;
