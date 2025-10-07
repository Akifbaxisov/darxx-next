'use client';

import { useEffect, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '@/hooks/use-language';
import { ADVERT_STATUS, ADVERT_TYPE, PROPERTY_TYPE } from '@/types';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/features/userSlice';

import { useGetApiV1ClientAdsByIdQuery } from '@/service/api/allApis';
import SEO from '@/components/common/seo';
import { LoadingOverlay } from '@/components/common/loading-overlay';
import AdvertHeader from '@/components/advert_components/header';
import ImageSection from '@/components/advert_components/images-section';
import AdvertImagesModal from '@/components/advert_components/images-modal';
import AdvertAbout from '@/components/advert_components/about';
import OtherAdverts from '@/components/advert_components/other-adverts';
import Print from '@/components/advert_components/print';
import MobilePhoneFloatingButton from '@/components/common/mobile-call';

interface AdvertPageProps {
  params: { id: string };
}

export default function AdvertPage({ params }: AdvertPageProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { selectedLanguageId } = useLanguage();
  const { user } = useSelector(selectUser);

  const { id } = params;

  const languageMap: Record<string, string> = {
    '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
    '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
    '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
  };

  const lang = selectedLanguageId && languageMap[selectedLanguageId] ? languageMap[selectedLanguageId] : 'en';

  const { data: advert, isLoading, isFetching } = useGetApiV1ClientAdsByIdQuery({ id: +id });

  useEffect(() => {
    setTimeout(() => window.scrollTo({ top: 0 }), 100);
  }, []);

  // Safely get names with fallback to empty string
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

  const target = useMemo(
    () =>
      advert?.target?.targetDictionaryGetAllDtos?.find(
        (i) => !selectedLanguageId || i.languageId === selectedLanguageId
      )?.name ?? '',
    [selectedLanguageId, advert?.target?.targetDictionaryGetAllDtos]
  );

  const addressData = {
    country,
    city,
    district,
    metro,
    target,
    latitude: advert?.latitude,
    longitude: advert?.longitude,
  };

  const images = useMemo(() => {
    const imgs = advert?.images ?? [];
    return [...imgs].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }, [advert?.images]);

  const videos = useMemo(() => {
    const vids = advert?.adsVideos ?? [];
    return [...vids].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }, [advert?.adsVideos]);

  if (isLoading || isFetching) return <LoadingOverlay fullScreen />;

  if (!advert || (user?.id !== advert.appUserId && advert.adsStatus !== ADVERT_STATUS.Active)) {
    toast.warning(t('advert.not-found'));
    router.push('/');
    return null;
  }

  const isOwner = user?.id === advert.appUserId;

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
  titleArr.push(propertyTypeObj[advert.propertyType as PROPERTY_TYPE]?.toLowerCase() ?? '', `${advert.propertyArea ?? ''} m²,`, `${district || metro || city}`);

  const headerData = {
    type: advert.advertType === ADVERT_TYPE.SALE ? t('advert.sale') : t('advert.rent'),
    title: titleArr.join(' '),
    status: advert.adsStatus as ADVERT_STATUS,
  };

  return (
    <>
      <SEO
        title={`${headerData.title} | Darxx.az`}
        description={advert.description ?? ''}
        url={`https://darxx.az/advert/${advert.id}`}
        image={images[0]?.largeImage ?? 'https://darxx.az/logo.png'}
        lang={lang}
      />

      <div key={advert.id} className="print:hidden w-full px-5 md:px-0 md:w-[925px] lg:w-[1240px] md:mx-auto">
        <AdvertHeader isOwner={isOwner} data={headerData} />
        <ImageSection images={images} videos={videos} />
        <AdvertImagesModal images={images} videos={videos} />
        <AdvertAbout advert={advert} addressData={addressData} />
        <MobilePhoneFloatingButton advert={advert} />
      </div>

      <OtherAdverts />

      <div className="print:block hidden">
        <Print advert={advert} header={headerData} address={addressData} images={images} />
      </div>
    </>
  );
}
