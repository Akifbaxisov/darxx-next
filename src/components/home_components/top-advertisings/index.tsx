'use client'

import dynamic from 'next/dynamic';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { useGetApiV1ClientAdvertisementsQuery } from '@/service/api/allApis';
import { Skeleton } from '@/components/common/skeleton';
import { forceHttps } from '@/lib/utils';

const Swiper = dynamic(() => import('swiper/react').then(mod => mod.Swiper), { ssr: false });
const SwiperSlide = dynamic(() => import('swiper/react').then(mod => mod.SwiperSlide), { ssr: false });

const TopAdvertisings = () => {
  const { data, isLoading } = useGetApiV1ClientAdvertisementsQuery({
    isPaginated: false,
  });

  return (
    <div className="md:w-[925px] lg:w-[1070px] mx-auto z-10 relative md:-mt-12 mb-10">
      <Swiper
        className="w-full duration-150 m-0 p-2"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          0: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1070: { slidesPerView: 5 },
        }}
        loop={true}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        modules={[Autoplay, EffectCoverflow]}
      >
        {isLoading &&
          [...Array(9)].map((_, idx) => (
            <SwiperSlide key={idx} className="px-2.5">
              <Skeleton className="w-full h-24 border border-dark-20 rounded-md block" />
            </SwiperSlide>
          ))}

        {data?.items?.map((item, idx) => (
          <SwiperSlide key={idx} className="px-2.5">
            <Link href={item.url!}>
              <div className="block rounded-md border border-dark-20 w-full aspect-[16/9] overflow-hidden cursor-pointer group transition-transform duration-300 ease-in-out">
                <img
                  src={forceHttps(item.image)}
                  alt={item.url ?? ''}
                  loading="eager"
                  className="w-full h-full object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:shadow-xl"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/not-found.png';
                  }}
                />
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TopAdvertisings;
