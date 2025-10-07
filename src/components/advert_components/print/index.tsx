'use client';

import { ReactComponent as LogoImg } from 'assets/images/logo.svg';
import Link from 'next/link';
import React from 'react';
import {
    DarxApplicationDtOsAdsDtOsAdsGetDto,
    DarxApplicationDtOsAdsDtOsAdsImageGetDto,
} from '@/service/api/allApis';
import AdvertAboutLabelSection from '../about/labelSection';
import AdvertAboutDescriptionSection from '../about/descriptionSection';
import AdvertAboutAddressSection from '../about/addressSection';
import AdvertAboutPriceSection from '../about/priceSection';
import AdvertAboutOwnerSection from '../about/ownerSection';
import { useSearchParams } from 'next/navigation';
import { paths } from '@/lib/constants/paths';
import { forceHttps } from '@/lib/utils';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
    header: {
        title: string;
        type: string;
    };
    address: {
        country: string;
        city: string;
        district?: string | null;
        metro?: string | null;
        latitude?: string | null;
        longitude?: string | null;
    };
    images: DarxApplicationDtOsAdsDtOsAdsImageGetDto[];
};

const Print = ({ advert, header, address, images }: Props) => {
    const { title, type } = header;
    const searchParams = useSearchParams();
    const hideNumber = searchParams?.get('i') !== 'p';

    return (
        <div className="w-full">
            <Link href={paths.home} className="flex items-center gap-x-2">
                <LogoImg className="hidden md:block" />
                <p className="text-white md:text-black font-newsreader text-[24px] leading-[24px] font-normal tracking-[0.04em] translate-y-0.5">
                    DARXX
                </p>
            </Link>
            <div className="w-full grid grid-cols-1 sm:grid-cols-[1fr,300px] pt-6 gap-4">
                <div>
                    <h3 className="text-brend font-bold tracking-[1.92px] uppercase">#{type}</h3>
                    <h1 className="text-[24px] leading-[32px] font-bold text-txt-60 md:w-[644px] my-2">
                        {title}
                    </h1>
                    <AdvertAboutLabelSection advert={advert} />
                    <AdvertAboutPriceSection advert={advert} hideNumber={hideNumber} />
                    <AdvertAboutAddressSection addressData={address} />
                    <AdvertAboutDescriptionSection
                        data={{
                            description: advert.description,
                            watchCount: advert.watchCount,
                        }}
                    />
                    <AdvertAboutOwnerSection advert={advert} />
                </div>
                <div className="flex flex-col gap-y-2">
                    {images.map((item, idx) => (
                        <div key={idx} className="flex items-center h-[180px]">
                            <img
                                src={forceHttps(item.largeImage)}
                                alt="Advert"
                                width={100}
                                height={100}
                                loading="lazy"
                                className={`rounded-2xl w-full h-full object-cover rotate-${item.rotate}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Print;
