'use client';

import { useEffect, useMemo, useState } from 'react';
import CabinetLayout from '../layout';
import Filters from '@/components/common/filters';
import AdvertCard from '@/components/common/advert-card';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientAdsGetAllCurrentUserAdsQuery,
} from '@/service/api/allApis';
import { ADVERT_STATUS, IOption } from '@/types';
import { useTranslation } from 'react-i18next';
import { RenderIf } from '@/components/common/render-if';
import InfiniteScroll from 'react-infinite-scroll-component';
import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';
import { Spinner } from '@/components/common/spinner';
import AdvertReactivateModal from '@/layout/advert-reactivate-modal';

const CabinetAdvertPage = () => {
    const { t } = useTranslation();
    const [selectedFilterOption, setSelectedFilterOption] = useState({
        value: String(ADVERT_STATUS.ALL),
        label: t('general.all-adverts'),
    });
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);
    const { data, isLoading, isFetching, status } = useGetApiV1ClientAdsGetAllCurrentUserAdsQuery(
        {
            ...pagination,
            status:
                selectedFilterOption.value === String(ADVERT_STATUS.ALL)
                    ? undefined
                    : (selectedFilterOption.value as Exclude<ADVERT_STATUS, ADVERT_STATUS.ALL>),
        },
        { refetchOnMountOrArgChange: true },
    );

    const loading = isLoading && isFetching;

    const hasMore = !!(
        data &&
        data.totalPages &&
        data.pageNumber &&
        data?.totalPages > data?.pageNumber
    );

    function getNextPage() {
        setPagination((prev) => ({ ...prev, pageNumber: prev.pageNumber + 1 }));
    }

    const filters = useMemo(() => {
        const total =
            (data?.additionalInfo?.ActiveCount ?? 0) +
            (data?.additionalInfo?.ExpiredCount ?? 0) +
            (data?.additionalInfo?.PendingCount ?? 0) +
            (data?.additionalInfo?.RejectedCount ?? 0);

        return [
            {
                value: String(ADVERT_STATUS.ALL),
                label: t('general.all-adverts'),
                count: total || null,
            },
            {
                value: String(ADVERT_STATUS.Active),
                label: t('cabinet.active-adverts'),
                count: data?.additionalInfo?.ActiveCount ?? null,
            },
            {
                value: String(ADVERT_STATUS.Expired),
                label: t('cabinet.expired-adverts'),
                count: data?.additionalInfo?.ExpiredCount ?? null,
            },
            {
                value: String(ADVERT_STATUS.Pending),
                label: t('cabinet.pending-adverts'),
                count: data?.additionalInfo?.PendingCount ?? null,
            },
            {
                value: String(ADVERT_STATUS.Rejected),
                label: t('cabinet.rejected-adverts'),
                count: data?.additionalInfo?.RejectedCount ?? null,
            },
        ];
    }, [data?.additionalInfo, t]);

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const items = data?.items ?? [];
            setItems((prev) => (pagination.pageNumber > 1 ? [...prev, ...items] : items));
        }
    }, [status]);

    useEffect(() => {
        setPagination(DEFAULT_PAGINATION_DATA);
        setItems([]);
    }, [selectedFilterOption.value]);

    return (
        <CabinetLayout>
            <Filters
                options={filters}
                onOptionChange={(option: IOption) => setSelectedFilterOption(option)}
                selectedOption={selectedFilterOption}
                wrapperClassName="lg:flex-nowrap text-xs md:text-sm my-4 mb-8"
            />
            <InfiniteScroll
                dataLength={items.length}
                next={getNextPage}
                hasMore={hasMore}
                loader={<Spinner size={40} color="rgb(177,146,76)" className="mt-6 mx-auto " />}
                className="overflow-visible"
            >
                <div className="w-full grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5 md:gap-x-3">
                    <RenderIf condition={loading}>
                        {[...Array(3)].map((_, index) => (
                            <AdvertCard.Skeleton key={index} />
                        ))}
                    </RenderIf>
                    <RenderIf condition={!loading}>
                        {items?.map((advert) => (
                            <AdvertCard key={advert.id} advert={advert} isCurrentUserOwner />
                        ))}
                    </RenderIf>
                </div>
            </InfiniteScroll>
            <RenderIf condition={!loading && !items?.length}>
                <p className="w-full text-center pt-12 text-3xl text-muted-foreground">
                    {t('cabinet.no-adverts-found')}
                </p>
            </RenderIf>
            <AdvertReactivateModal />
        </CabinetLayout>
    );
};

export default CabinetAdvertPage;
