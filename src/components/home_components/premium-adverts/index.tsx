'use client'

import AdvertCard from '@/components/common/advert-card';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useGetApiV1ClientAdsQuery } from '@/service/api/allApis';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Swiper = dynamic(() => import('swiper/react').then(mod => mod.Swiper), { ssr: false });
const SwiperSlide = dynamic(() => import('swiper/react').then(mod => mod.SwiperSlide), { ssr: false });

const PremiumAdverts = () => {
  const { t } = useTranslation();
  const { data, isLoading, isFetching } = useGetApiV1ClientAdsQuery({
    isPaginated: false,
    pageSize: 20,
    isPremium: true,
  });
  const loading = isFetching || isLoading;

  if (data && data.items?.length === 0) return null;

  return (
    <div className="mt-10 md:mt-0 mb-6 md:mb-10 lg:mb-20 w-full px-5 md:px-0 md:w-[925px] lg:w-[1240px] mx-auto block md:hidden">
      <h2 className="text-brend text-center text-[32px] leading-[44px] font-bold tracking-[3.84px] mb-6">
        {t('general.premium-adverts')}
      </h2>

      <Swiper
        loop
        freeMode
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, pauseOnMouseEnter: true }}
        slidesPerView="auto"
        className="w-full md:h-[500px] mx-auto lg:h-[520px] mt-0 md:mt-10 py-6 md:py-10 select-none"
        modules={[Navigation, Pagination, Autoplay]}
      >
        {loading &&
          [...Array(3)].map((_, index) => (
            <SwiperSlide
              key={index}
              className="w-[180px] sm:w-[240px] md:w-[320px] mx-2 md:mx-6"
            >
              <AdvertCard.Skeleton />
            </SwiperSlide>
          ))}

        {data?.items?.map((advert) => (
          <SwiperSlide
            key={advert.id}
            className="w-[180px] sm:w-[240px] md:w-[320px] mr-2 md:mr-6"
            onClick={() => {
              if (typeof window !== 'undefined') window.scrollTo(0, 0);
            }}
          >
            <AdvertCard advert={advert} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="text-center mt-2">
        <Link href="/adverts?isPremium=true" className="text-[16px] text-brend font-semibold hover:underline">
          {t('general.more-premium-advert')}
        </Link>
      </div>
    </div>
  );
};

export default PremiumAdverts;
