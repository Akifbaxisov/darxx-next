'use client';

import ButtonPrimary from '@/components/common/button/primary';
import { RenderIf } from '@/components/common/render-if';
import { cn, formatDate, formatPhoneNumber, formatPrice } from '@/lib/utils';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import {
    DarxApplicationDtOsAdsDtOsAdsGetDto,
    useGetApiV1ClientCurrenciesQuery,
} from '@/service/api/allApis';
import { useAppDispatch, useAppSelector } from '@/store';
import { selectSettings, setCurrency } from '@/store/features/settingsSlice';
import { selectUser } from '@/store/features/userSlice';
import { ADVERT_OWNER_TYPE, ADVERT_TYPE, MORTGAGE_STATUS, PRICE_TYPE, IOption } from '@/types';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
    hideNumber?: boolean;
};

const AdvertAboutPriceSection = ({ advert, hideNumber }: Props) => {
    const [showPhoneNumber, setShowPhoneNumber] = useState(false);
    const { currency, printWithPhone } = useAppSelector(selectSettings);
    const { user } = useAppSelector(selectUser);
    const dispatch = useAppDispatch();
    const { t } = useTranslation();

    const isOwner = user?.id === advert.appUserId;
    const isPremium = !!(
        advert.isPremium &&
        advert.premiumExpireDate &&
        moment.utc(advert.premiumExpireDate).isAfter(moment().utc())
    );
    const isVip = !!(
        advert.isVIP &&
        advert.vipExpireDate &&
        moment.utc(advert.vipExpireDate).isAfter(moment().utc())
    );

    const { data } = useGetApiV1ClientCurrenciesQuery({ isPaginated: false });
    const currencies = data?.items || [];
    const options: IOption[] = currencies.map((c) => ({
        value: String(c.exchangeRate!),
        label: c.code!,
    }));

    const handleCurrencyChange = (currencyCode: string) => {
        const selected = currencies.find((c) => c.code === currencyCode);
        if (selected) {
            dispatch(
                setCurrency({
                    code: selected.code!,
                    exchangeRate: String(selected.exchangeRate!),
                }),
            );
        }
    };

    return (
        <div className="print:mt-4 print:px-3 mt-5 p-[25px] shadow-box print:shadow-none print:border print:border-primary rounded-xl">
            <div className="flex">
                <span className="text-txt text-[20px] md:text-[30px] font-medium mr-1 md:mr-3">
                    {formatPrice(advert.price, +currency.exchangeRate)} {currency.code}
                </span>
                <RenderIf condition={advert.advertType === ADVERT_TYPE.RENT}>
                    <span className="md:translate-y-1.5 text-muted-foreground text-base md:text-xl">
                        /{' '}
                        {advert.priceType === PRICE_TYPE.DAILY
                            ? t('advert.daily')
                            : t('advert.monthly')}
                    </span>
                </RenderIf>
            </div>

            <div className="flex items-center space-x-2 mt-2">
                {options.map((opt) => {
                    const isActive = currency.code === opt.label;
                    return (
                        <button
                            key={opt.label}
                            onClick={() => handleCurrencyChange(opt.label)}
                            className={cn(
                                'flex items-center justify-center gap-1 text-sm px-3 py-1 border rounded-md',
                                isActive
                                    ? 'bg-primary text-white border-primary'
                                    : 'bg-white text-muted-foreground border-gray-300 hover:bg-gray-100',
                            )}
                        >
                            {opt.label === 'AZN' && '₼'}
                            {opt.label === 'USD' && '$'}
                            {opt.label === 'EUR' && '€'}
                            <span className="font-medium">{opt.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="text-dark text-xs md:text-[16px] font-medium mt-3 md:mt-6">
                <RenderIf condition={advert.advertType === ADVERT_TYPE.SALE}>
                    <p className="flex justify-between mb-4">
                        <span className="block">{t('advert.price-for-per-m2')}</span>
                        <span>
                            {formatPrice(
                                advert.price! / advert.propertyArea! || 1,
                                +currency.exchangeRate,
                            )}{' '}
                            {currency.code}
                        </span>
                    </p>
                    <p className="flex justify-between mb-4">
                        <span>{t('advert.mortgage-status')}</span>
                        <span>
                            {advert.mortgageStatus === MORTGAGE_STATUS.YES
                                ? t('general.possible')
                                : t('general.not-possible')}
                        </span>
                    </p>
                </RenderIf>

                <p className="flex justify-between mb-4">
                    <span>{t('advert.advert-owner')}</span>
                    <span>
                        {advert.advertOwnerType == ADVERT_OWNER_TYPE.OWNER
                            ? t('advert.owner')
                            : advert.advertOwnerType == ADVERT_OWNER_TYPE.AGENCY
                            ? t('advert.agency')
                            : t('advert.intermediary')}
                    </span>
                </p>

                <RenderIf condition={isOwner && isVip}>
                    <p className="flex justify-between mb-4">
                        <span className="flex gap-x-2">VIP</span>
                        <span>
                            {formatDate({
                                inputDate: advert.vipExpireDate!,
                                format: 'DD/MM/YY HH:mm',
                            })}
                        </span>
                    </p>
                </RenderIf>

                <RenderIf condition={isOwner && isPremium}>
                    <p className="flex justify-between mb-4">
                        <span className="flex gap-x-2">PREMIUM</span>
                        <span>
                            {formatDate({
                                inputDate: advert.premiumExpireDate!,
                                format: 'DD/MM/YY HH:mm',
                            })}
                        </span>
                    </p>
                </RenderIf>
            </div>

            <RenderIf condition={!hideNumber}>
                {showPhoneNumber ? (
                    <div className="space-y-2">
                        <a
                            href={`tel:${advert.phoneNumber}`}
                            className="w-full h-12 bg-primary flex justify-center items-center gap-2 text-lg text-white tracking-widest font-bold"
                        >
                            <FaPhone />
                            {formatPhoneNumber(advert.phoneNumber ?? '')}
                        </a>
                        <RenderIf
                            condition={
                                !!advert.userDto?.phoneNumber &&
                                advert.userDto?.phoneNumber !== advert.phoneNumber
                            }
                        >
                            <a
                                href={`https://wa.me/${advert.userDto?.phoneNumber?.replace(
                                    /[^0-9]/g,
                                    '',
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full h-12 bg-green-600 flex justify-center items-center gap-2 text-lg text-white tracking-widest font-bold"
                            >
                                <FaWhatsapp />
                                {formatPhoneNumber(advert.userDto?.phoneNumber ?? '')}
                            </a>
                        </RenderIf>
                    </div>
                ) : (
                    <ButtonPrimary
                        text={t('advert.show-phone-number')}
                        onClick={() => setShowPhoneNumber(true)}
                        className="print:hidden rounded-none text-base md:text-[20px] h-12"
                    />
                )}
            </RenderIf>

            {printWithPhone && (
                <a
                    href={`tel:${advert.phoneNumber}`}
                    className="print:flex hidden w-full h-12 bg-primary justify-center items-center text-lg text-white tracking-widest font-bold"
                >
                    {formatPhoneNumber(advert.phoneNumber ?? '')}
                </a>
            )}
        </div>
    );
};

export default AdvertAboutPriceSection;
