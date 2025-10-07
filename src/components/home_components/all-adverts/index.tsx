'use client'

import AdvertCard from '@/components/common/advert-card';
import AdvertWrapper from '@/layout/advert-wrapper';
import React, { Fragment, useEffect, useState } from 'react';
import { IOption, PROPERTY_TYPE } from '@/types';
import Filters from '@/components/common/filters';
import {
    DarxApplicationDtOsAdsDtOsAdsGetAllDto,
    useGetApiV1ClientAdsQuery,
    useGetApiV1ClientHomeAdvertisingsQuery,
} from '@/service/api/allApis';
import InfiniteScroll from 'react-infinite-scroll-component';
import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import { DEFAULT_PAGINATION_DATA } from '@/lib/constants';
import { useTranslation } from 'react-i18next';
import { forceHttps } from '@/lib/utils';
import Link from 'next/link';

const AllAdverts = () => {
    const { t } = useTranslation();
    const [filterPropertyType, setFilterPropertyType] = useState<IOption>({
        value: '',
        label: t('general.all-adverts'),
    });
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_DATA);
    const [items, setItems] = useState<DarxApplicationDtOsAdsDtOsAdsGetAllDto[]>([]);

    const { data: homeAdvertisings } = useGetApiV1ClientHomeAdvertisingsQuery({
        isPaginated: false,
    });
    const { data, isLoading, status } = useGetApiV1ClientAdsQuery(
        {
            ...pagination,
            ...(filterPropertyType.value
                ? { propertyType: filterPropertyType.value as PROPERTY_TYPE }
                : {}),
        },
        {
            refetchOnMountOrArgChange: true,
        }
    );

    function getNextPage() {
        setPagination({ ...pagination, pageNumber: pagination.pageNumber + 1 });
    }

    const hasMore = !!(
        data &&
        data.totalPages &&
        data.pageNumber &&
        data?.totalPages > data?.pageNumber
    );

    const filterOptions = [
        { value: '', label: t('general.all-adverts') },
        { value: String(PROPERTY_TYPE.NEW_BUILDING), label: t('advert.new-building') },
        { value: String(PROPERTY_TYPE.OLD_BUILDING), label: t('advert.old-building') },
        { value: String(PROPERTY_TYPE.COMMERCIAL), label: t('advert.commercial') },
        { value: String(PROPERTY_TYPE.OFFICE), label: t('advert.office') },
        { value: String(PROPERTY_TYPE.GARAGE), label: t('advert.garage') },
        { value: String(PROPERTY_TYPE.YARD_HOUSE), label: t('advert.yard-house') },
        { value: String(PROPERTY_TYPE.LAND), label: t('advert.land') },
    ];

    const handlePropertyFilterChange = (option: IOption) => {
        setFilterPropertyType(option);
        setPagination(DEFAULT_PAGINATION_DATA);
    };

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            const newItems = data?.items ?? [];
            setItems((prev) =>
                pagination.pageNumber > 1 ? [...prev, ...newItems] : newItems
            );
        }
    }, [status, data, pagination.pageNumber]);

    const firstHomeAdvertising = homeAdvertisings?.items?.[0];

    return (
        <div className="w-full px-5 md:px-0 md:w-[925px] lg:w-[1240px] mx-auto z-[1] relative mt-4 md:mt-0">
            <RenderIf condition={!!firstHomeAdvertising?.image}>
                <Link href={firstHomeAdvertising?.url ?? ''} target="_blank">
                    <img
                        src={forceHttps(firstHomeAdvertising?.image)}
                        alt="Home Advertising"
                        width={100}
                        height={160}
                        loading="lazy"
                        className="w-full mb-6 h-[160px] object-cover"
                    />
                </Link>
            </RenderIf>

            <h2 className="text-brend text-center text-[32px] leading-[44px] font-bold tracking-[3.84px]">
                {t('general.all-adverts')}
            </h2>

            <Filters
                options={filterOptions}
                selectedOption={filterPropertyType}
                onOptionChange={handlePropertyFilterChange}
            />

            <InfiniteScroll
                dataLength={items.length}
                next={getNextPage}
                hasMore={hasMore}
                loader={<Spinner size={40} color="rgb(177,146,76)" className="mt-6 mx-auto" />}
            >
                <AdvertWrapper>
                    <RenderIf condition={isLoading}>
                        {[...Array(12)].map((_, index) => (
                            <AdvertCard.Skeleton key={index} />
                        ))}
                    </RenderIf>

                    <RenderIf condition={!isLoading}>
                        {items.map((advert, idx) => (
                            <Fragment key={advert.id}>
                                <RenderIf
                                    condition={
                                        idx !== 0 &&
                                        idx % 24 === 0 &&
                                        !!homeAdvertisings?.items?.[idx / 24]?.image
                                    }
                                >
                                    <Link
                                        href={homeAdvertisings?.items?.[idx / 24]?.url ?? ''}
                                        target="_blank"
                                        className="col-span-2 md:col-span-3 lg:col-span-4"
                                    >
                                        <img
                                            src={forceHttps(homeAdvertisings?.items?.[idx / 24]?.image)}
                                            height={160}
                                            width={100}
                                            loading="lazy"
                                            alt="Home Advertising"
                                            className="w-full h-[160px] object-cover"
                                        />
                                    </Link>
                                </RenderIf>
                                <AdvertCard advert={advert} />
                            </Fragment>
                        ))}
                    </RenderIf>
                </AdvertWrapper>
            </InfiniteScroll>
        </div>
    );
};

export default AllAdverts;
