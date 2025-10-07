'use client'

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

import Image from 'next/image';
import React, { useCallback, useRef } from 'react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useGetApiV1ClientSlidersQuery } from '@/service/api/allApis';
import { Skeleton } from '@/components/common/skeleton';
import { useLanguage } from '@/hooks/use-language';
import { cn, forceHttps } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const LandingSlider = () => {
    const { data, isLoading } = useGetApiV1ClientSlidersQuery({ isPaginated: false });
    const { selectedLanguageId } = useLanguage();
    const router = useRouter(); // App Router-un useRouter hook-u
    const sliderRef = useRef<any>(null);

    const handlePrev = useCallback(() => sliderRef.current?.swiper.slidePrev(), []);
    const handleNext = useCallback(() => sliderRef.current?.swiper.slideNext(), []);

    return (
        <Swiper
            loop
            ref={sliderRef}
            className="w-full duration-150 m-0 relative px-4 sm:px-0"
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            modules={[EffectFade, Navigation, Pagination, Autoplay]}
        >
            {data?.items?.map((slide, idx) => {
                const item = slide?.sliderDictionaryGetAllDtos?.find(
                    (i) => i.languageId === selectedLanguageId
                );
                if (!item) return null;

                const { image, redirectUrl } = slide;
                const { title, description } = item;

                return (
                    <SwiperSlide
                        key={idx}
                        className={cn('relative group', redirectUrl && 'cursor-pointer')}
                        onClick={() => {
                            if (!redirectUrl) return;
                            const url = new URL(redirectUrl);
                            if (window.location.hostname === url.hostname) {
                                router.push(url.pathname); // App Router push
                                return;
                            }
                            window.location.href = redirectUrl;
                        }}
                    >
                        <img
                            src={forceHttps(image)}
                            alt="Slide"
                            width={445}
                            height={275}
                            loading="eager"
                            className="w-full h-[300px] md:h-[275px] lg:h-[445px] object-cover rounded-[15px] transition-transform duration-300"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/not-found.png';
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-[15px] p-5 flex flex-col justify-end">
                            <h2 className="text-white text-lg md:text-2xl font-bold mb-2 animate-fade-in-up">
                                {title}
                            </h2>
                            <p className="text-white text-sm md:text-base line-clamp-3 animate-fade-in-up delay-100">
                                {description}
                            </p>
                        </div>
                    </SwiperSlide>
                );
            })}

            {isLoading && (
                <SwiperSlide className="px-4 w-full z-[50]">
                    <Skeleton className="w-[360px] h-6 md:h-8 ml-1" />
                    <Skeleton className="w-[calc(100%-8px)] mx-auto h-[80px] mt-3" />
                    <Skeleton className="w-full aspect-video md:w-[485px] lg:w-[560px] md:h-[275px] lg:h-[300px] mt-4 ml-1 rounded-[15px]" />
                </SwiperSlide>
            )}

            <button
                className="absolute left-[2px] bottom-[calc(50%-30px)] md:bottom-[118px] lg:bottom-[150px] z-10 w-10 h-10 bg-white rounded-full grid place-items-center border border-transparent hover:border-primary duration-100"
                style={{
                    boxShadow:
                        'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
                onClick={handlePrev}
            >
                <Image src="/assets/icons/arrow-left.svg" alt="Prev" width={20} height={20} />
            </button>
            <button
                className="absolute right-[2px] bottom-[calc(50%-30px)] md:bottom-[118px] lg:bottom-[150px] z-10 w-10 h-10 bg-white rounded-full grid place-items-center border border-transparent hover:border-primary duration-100"
                style={{
                    boxShadow:
                        'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
                onClick={handleNext}
            >
                <Image
                    src="/assets/icons/arrow-left.svg"
                    alt="Next"
                    width={20}
                    height={20}
                    className="rotate-180"
                />
            </button>
        </Swiper>
    );
};

export default LandingSlider;


