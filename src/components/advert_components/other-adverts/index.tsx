'use client';

import AdvertCard from '@/components/common/advert-card';
import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import AdvertWrapper from '@/layout/advert-wrapper';
import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { usePathname } from 'next/navigation';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientAdsQuery,
} from '@/service/api/allApis';

const OtherAdverts = () => {
    const { t } = useTranslation();
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);
    const { data, isLoading, status } = useGetApiV1ClientAdsQuery(pagination, {
        refetchOnMountOrArgChange: true,
    });

    const pathname = usePathname() ?? '';
    const id = +(pathname.split('/').pop() ?? 0);

    const hasMore = !!(
        data &&
        data.totalPages &&
        data.pageNumber &&
        data?.totalPages > data?.pageNumber
    );

    function getNextPage() {
        setPagination({ ...pagination, pageNumber: pagination.pageNumber + 1 });
    }

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const newItems = data?.items ?? [];
            setItems((prev) => (pagination.pageNumber > 1 ? [...prev, ...newItems] : newItems));
        }
    }, [status, data, pagination.pageNumber]);

    return (
        <div className="w-full px-5 md:px-0 md:w-[925px] lg:w-[1240px] mx-auto z-[1] relative print:hidden">
            <h3 className="text-brend text-[20px] md:text-[32px] font-bold tracking-[3.84px] text-center mb-6">
                {t('general.other-offers')}
            </h3>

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
                        {items.map((advert) => {
                            if (advert.id === id) return null;
                            return <AdvertCard key={advert.id} advert={advert} />;
                        })}
                    </RenderIf>
                </AdvertWrapper>
            </InfiniteScroll>
        </div>
    );
};

export default OtherAdverts;
