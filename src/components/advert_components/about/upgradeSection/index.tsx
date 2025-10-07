'use client';

import { ReactComponent as ArrowUpIcon } from 'assets/icons/long-arrow-up.svg';
import { ReactComponent as PremiumIcon } from 'assets/icons/premium.svg';
import Image from 'next/image';
import VipImg from 'assets/icons/vip.png';
import { useModal } from '@/hooks/use-modal';
import { formatPrice } from '@/lib/utils';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    DarxApplicationDtOsAdsDtOsAdsGetDto,
    useGetApiV1ClientAdFeaturesQuery,
} from '@/service/api/allApis';
import { useAppSelector } from '@/store';
import { selectSettings } from '@/store/features/settingsSlice';
import { ADVERT_UPGRADE_PLAN } from '@/types';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
};

const AdvertAboutUpgradeSection = ({ advert }: Props) => {
    const { t } = useTranslation();
    const { onOpen } = useModal();
    const { currency } = useAppSelector(selectSettings);
    const { data } = useGetApiV1ClientAdFeaturesQuery({ isPaginated: false });

    function openUpgradeModal(type: ADVERT_UPGRADE_PLAN) {
        onOpen('advertUpgrade', {
            upgradeData: {
                type,
                advertId: advert.id!,
            },
        });
    }

    const forwardPrice = useMemo(
        () =>
            data?.items
                ?.find((item) => item.name === ADVERT_UPGRADE_PLAN.FORWARD)
                ?.pricings?.find((item) => item.durationInDays === 1)?.price || 3,
        [data?.items],
    );
    const vipPrice = useMemo(
        () =>
            data?.items
                ?.find((item) => item.name === ADVERT_UPGRADE_PLAN.VIP)
                ?.pricings?.find((item) => item.durationInDays === 1)?.price || 5,
        [data?.items],
    );
    const premiumPrice = useMemo(
        () =>
            data?.items
                ?.find((item) => item.name === ADVERT_UPGRADE_PLAN.PREMIUM)
                ?.pricings?.find((item) => item.durationInDays === 1)?.price || 6,
        [data?.items],
    );

    return (
        <div className="grid grid-cols-3 gap-2 mt-6 md:mt-0 ">
            <button
                onClick={() => openUpgradeModal(ADVERT_UPGRADE_PLAN.FORWARD)}
                className="shadow-box w-full h-full grid grid-cols-[1fr_24px] px-1 sm:px-2 py-2 rounded-xl items-center hover:scale-[1.01] duration-100"
            >
                <div>
                    <p className="text-sm font-bold">{t('advert.move-forward')}</p>
                    <span className="text-sm text-brend">
                        {formatPrice(forwardPrice, +currency.exchangeRate)} {currency.code}
                    </span>
                </div>
                <ArrowUpIcon className="w-6 h-6" />
            </button>
            <button
                onClick={() => openUpgradeModal(ADVERT_UPGRADE_PLAN.VIP)}
                className="shadow-box w-full h-full grid grid-cols-[1fr_24px] px-1 sm:px-2 py-2 rounded-xl items-center hover:scale-[1.01] duration-100"
            >
                <div>
                    <p className="text-sm font-bold">{t('advert.make-vip')}</p>
                    <span className="text-sm text-brend">
                        {formatPrice(vipPrice, +currency.exchangeRate)} {currency.code}
                    </span>
                </div>
                <Image
                    src={VipImg}
                    width={100}
                    height={100}
                    alt="VIP image"
                    className="w-full object-contain scale-125"
                />
            </button>
            <button
                onClick={() => openUpgradeModal(ADVERT_UPGRADE_PLAN.PREMIUM)}
                className="shadow-box w-full h-full grid grid-cols-[1fr_24px] px-1 sm:px-2 py-2 rounded-xl items-center hover:scale-[1.01] duration-100"
            >
                <div>
                    <p className="text-sm font-bold">{t('advert.make-premium')}</p>
                    <span className="text-sm text-brend">
                        {formatPrice(premiumPrice, +currency.exchangeRate)} {currency.code}
                    </span>
                </div>
                <PremiumIcon className="w-6 h-6" />
            </button>
        </div>
    );
};

export default AdvertAboutUpgradeSection;
