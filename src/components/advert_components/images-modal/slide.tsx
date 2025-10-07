'use client';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import 'swiper/css/zoom';

import { useRef, useState } from 'react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { CiVideoOn } from 'react-icons/ci';
import { TbHandClick } from 'react-icons/tb';
import { CircleArrowLeftIcon, CircleArrowRightIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { cn, forceHttps } from '@/lib/utils';
import { RenderIf } from '@/components/common/render-if';

import {
  DarxApplicationDtOsAdsDtOsAdsImageGetDto,
  DarxApplicationDtOsAdsDtOsAdsVideoGetDto,
} from '@/service/api/allApis';

type Props = {
  images: DarxApplicationDtOsAdsDtOsAdsImageGetDto[];
  videos: DarxApplicationDtOsAdsDtOsAdsVideoGetDto[];
};

const AdvertImagesModalSlider = ({ images, videos }: Props) => {
  const sliderRef = useRef<SwiperRef>(null);
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => sliderRef.current?.swiper.slidePrev();
  const handleNext = () => sliderRef.current?.swiper.slideNext();
  const handleSlideChange = (swiper: any) => setActiveIndex(swiper.activeIndex);

  const renderImageSlide = (item: DarxApplicationDtOsAdsDtOsAdsImageGetDto, idx: number) => (
    <SwiperSlide key={`image-slide-${item.id ?? idx}`} className="px-10">
      <div className="py-8 flex items-center gap-x-8 h-[590px] sm:h-[400px] md:h-[400px] lg:h-[550px] swiper-zoom-container relative">
        <img
          src={forceHttps(item.largeImage)}
          alt="Advert"
          width={100}
          height={100}
          onClick={() => item.isAdvertising && item.advertisingLink && window.open(item.advertisingLink, '_blank')}
          className={cn(
            'w-full h-full object-contain rounded-[3px]',
            item.isAdvertising && 'cursor-pointer',
            item.rotate && `rotate-[${item.rotate}]`
          )}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/not-found.png';
          }}
        />
        <RenderIf condition={!!item.isAdvertising}>
          <TbHandClick className="absolute top-[50%] right-[30%] w-12 h-12 text-blue-600 -rotate-12 animate-pulse" />
        </RenderIf>
      </div>
    </SwiperSlide>
  );

  const renderVideoSlide = (item: DarxApplicationDtOsAdsDtOsAdsVideoGetDto, idx: number) => (
    <SwiperSlide key={`video-slide-${item.id ?? idx}`} className="px-5">
      <div className="py-8 flex items-center gap-x-8 h-[550px]">
        <video
          src={forceHttps(item.video)}
          controls
          className="w-full h-full object-contain rounded-[3px]"
        />
      </div>
    </SwiperSlide>
  );

  const totalSlides = images.length + videos.length;

  return (
    <div className="pb-8 md:px-10">
      <div className="flex items-center">
        <button
          disabled={activeIndex === 0}
          onClick={handlePrev}
          className="h-14 hidden lg:grid place-items-center rounded-[10px] duration-100 disabled:opacity-70 ml-4"
        >
          <CircleArrowLeftIcon className="w-12 h-12 text-brend" />
        </button>

        <Swiper
          ref={sliderRef}
          className="w-full duration-150 m-0"
          zoom
          onSlideChange={handleSlideChange}
          modules={[Navigation, Pagination, Zoom]}
        >
          {images.map(renderImageSlide)}
          {videos.map(renderVideoSlide)}
        </Swiper>

        <button
          disabled={activeIndex === totalSlides - 1}
          onClick={handleNext}
          className="hidden lg:grid h-14 place-items-center rounded-[10px] duration-100 disabled:opacity-70 mr-4"
        >
          <CircleArrowRightIcon className="w-12 h-12 text-brend" />
        </button>
      </div>

      <div className="px-5 md:px-0 mx-auto flex gap-x-5 justify-start pb-2 overflow-x-auto custom-scroll">
        {images.map((item, idx) => (
          <img
            key={`thumb-img-${item.id ?? idx}`}
            src={forceHttps(item.largeImage)}
            onClick={() => sliderRef.current?.swiper.slideTo(idx)}
            alt="Slider Img"
            width={105}
            height={100}
            className={cn(
              'w-[105px] h-[100px] object-cover border-2 border-transparent cursor-pointer',
              idx === activeIndex && 'border-brend',
              item.isAdvertising && 'hidden'
            )}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/not-found.png';
            }}
          />
        ))}
        {videos.map((item, idx) => (
          <button
            key={`thumb-video-${item.id ?? idx}`}
            onClick={() => sliderRef.current?.swiper.slideTo(images.length + idx)}
            className="w-[105px] h-[100px] flex flex-col gap-1 items-center justify-center border border-black/20 cursor-pointer"
          >
            <CiVideoOn className="w-8 h-8 fill-black/80" />
            <p className="text-black/80">{t('general.video')}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdvertImagesModalSlider;
