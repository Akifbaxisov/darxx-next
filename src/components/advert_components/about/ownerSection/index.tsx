'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { DarxApplicationDtOsAdsDtOsAdsGetDto } from '@/service/api/allApis';
import { ADVERT_OWNER_TYPE } from '@/types';
import { SquareUserRoundIcon } from 'lucide-react';
import { paths } from '@/lib/constants/paths';
import { forceHttps } from '@/lib/utils';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
};

const AdvertAboutOwnerSection = ({ advert }: Props) => {
    const { t } = useTranslation();

    const ownerTypeLabel =
        advert.advertOwnerType === ADVERT_OWNER_TYPE.OWNER
            ? t('advert.owner')
            : advert.advertOwnerType === ADVERT_OWNER_TYPE.AGENCY
            ? t('advert.agency')
            : t('advert.intermediary');

    const ownerName =
        advert.advertOwnerType === ADVERT_OWNER_TYPE.OWNER ||
        advert.advertOwnerType === ADVERT_OWNER_TYPE.INTERMEDIARY
            ? `${advert.name} ${advert.surname}`
            : advert.userDto?.agencyName ?? '';

    const ownerImage = advert.userDto?.image;
    const isOwnerAgency = advert.advertOwnerType === ADVERT_OWNER_TYPE.AGENCY;

    if (isOwnerAgency && advert?.userDto && !advert.userDto.isAgency) {
        return null;
    }

    return (
        <div className="pb-[25px] mt-5 rounded-2xl shadow-box">
            <div className="h-[75px] bg-brend-20 rounded-t-2xl"></div>
            <div className="flex items-center flex-col gap-y-2 -mt-[37.5px] text-xs font-medium">
                {isOwnerAgency && ownerImage ? (
                    <Image
                        src={forceHttps(ownerImage)}
                        alt="Agency logo"
                        height={75}
                        width={75}
                        className="w-[75px] h-[75px] object-cover"
                        onError={(e) => {
                            e.currentTarget.src = '/not-found.png';
                        }}
                    />
                ) : (
                    <SquareUserRoundIcon className="w-[75px] h-[75px] object-cover stroke-white bg-brend rounded-2xl" />
                )}
                <h5>{ownerTypeLabel}</h5>
                {isOwnerAgency ? (
                    <Link
                        href={paths.agencies.view(advert.userDto?.userId ?? '')}
                        className="text-brend"
                    >
                        <h4 className="text-[20px]">{ownerName}</h4>
                    </Link>
                ) : (
                    <h4 className="text-[20px]">{ownerName}</h4>
                )}
            </div>
        </div>
    );
};

export default AdvertAboutOwnerSection;
