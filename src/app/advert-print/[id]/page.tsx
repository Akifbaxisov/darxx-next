'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '@/hooks/use-language';
import { LoadingOverlay } from '@/components/common/loading-overlay';
import { paths } from '@/lib/constants/paths';
import Print from '@/components/advert_components/print';
import { useAppSelector } from '@/store';
import { selectUser } from '@/store/features/userSlice';
import { useGetApiV1ClientAdsByIdQuery } from '@/service/api/allApis';
import { ADVERT_STATUS, ADVERT_TYPE, PROPERTY_TYPE } from '@/types';

interface AdvertPrintPageProps {
  params: { id: string };
}

export default function AdvertPrintPage({ params }: AdvertPrintPageProps) {
  const { id } = params;
  const router = useRouter();
  const { t } = useTranslation();
  const { selectedLanguageId } = useLanguage();
  const { user } = useAppSelector(selectUser);

  const { data: advert, isLoading } = useGetApiV1ClientAdsByIdQuery({ id: +id });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  // Safe access with fallback
  const country = useMemo(
    () =>
      advert?.country?.countryDictionaryGetAllDtos?.find(
        (i) => i.languageId === selectedLanguageId
      )?.name ?? advert?.country?.countryDictionaryGetAllDtos?.[0]?.name ?? '',
    [selectedLanguageId, advert?.country?.countryDictionaryGetAllDtos]
  );

  const city = useMemo(
    () =>
      advert?.city?.cityDictionaryGetAllDtos?.find(
        (i) => i.languageId === selectedLanguageId
      )?.name ?? advert?.city?.cityDictionaryGetAllDtos?.[0]?.name ?? '',
    [selectedLanguageId, advert?.city?.cityDictionaryGetAllDtos]
  );

  const district = useMemo(
    () =>
      advert?.district?.districtDictionaryGetAllDtos?.find(
        (i) => !selectedLanguageId || i.languageId === selectedLanguageId
      )?.name ?? '',
    [selectedLanguageId, advert?.district?.districtDictionaryGetAllDtos]
  );

  const metro = useMemo(
    () =>
      advert?.metro?.metroDictionaryGetAllDtos?.find(
        (i) => !selectedLanguageId || i.languageId === selectedLanguageId
      )?.name ?? '',
    [selectedLanguageId, advert?.metro?.metroDictionaryGetAllDtos]
  );

  const addressData = {
    country,
    city,
    district,
    metro,
    latitude: advert?.latitude,
    longitude: advert?.longitude,
  };

  const images = useMemo(() => {
    const imgs = advert?.images ?? [];
    return [...imgs].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }, [advert?.images]);

  if (isLoading) return <LoadingOverlay fullScreen />;

  if (!advert || (user?.id !== advert.appUserId && advert.adsStatus !== ADVERT_STATUS.Active)) {
    toast.warning(t('advert.not-found'));
    router.push(paths.home);
    return null;
  }

  const showRoomCount = [
    PROPERTY_TYPE.NEW_BUILDING,
    PROPERTY_TYPE.OLD_BUILDING,
    PROPERTY_TYPE.YARD_HOUSE,
    PROPERTY_TYPE.COMMERCIAL,
  ].includes(advert.propertyType as PROPERTY_TYPE);

  const titleArr: string[] = [
    advert.advertType === ADVERT_TYPE.SALE ? t('advert.for-sale') : t('advert.for-rent'),
  ];

  const propertyTypeObj: Record<PROPERTY_TYPE, string> = {
    [PROPERTY_TYPE.NEW_BUILDING]: t('advert.new-building'),
    [PROPERTY_TYPE.OLD_BUILDING]: t('advert.old-building'),
    [PROPERTY_TYPE.YARD_HOUSE]: t('advert.yard-house'),
    [PROPERTY_TYPE.OFFICE]: t('advert.office'),
    [PROPERTY_TYPE.GARAGE]: t('advert.garage'),
    [PROPERTY_TYPE.LAND]: t('advert.land'),
    [PROPERTY_TYPE.COMMERCIAL]: t('advert.commercial'),
  };

  if (showRoomCount) titleArr.push(t('advert.room-with-count', { count: advert.roomCount ?? 0 }));

  titleArr.push(
    propertyTypeObj[advert.propertyType as PROPERTY_TYPE]?.toLowerCase() ?? '',
    `${advert.propertyArea ?? ''} m²,`,
    `${district || metro || city}`
  );

  const headerData = {
    type: advert.advertType === ADVERT_TYPE.SALE ? t('advert.sale') : t('advert.rent'),
    title: titleArr.join(' '),
    status: advert.adsStatus as ADVERT_STATUS,
  };

  return (
    <div className="w-full max-w-[1024px] px-4 mx-auto my-10">
      <Print advert={advert} header={headerData} address={addressData} images={images} />
    </div>
  );
}
