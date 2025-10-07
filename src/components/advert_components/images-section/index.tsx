'use client';

import { useRef } from 'react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';

import { RenderIf } from '@/components/common/render-if';
import { useModal } from '@/hooks/use-modal';
import { TbHandClick } from 'react-icons/tb';
import { forceHttps } from '@/lib/utils';

import { ReactComponent as ImageIcon } from 'assets/icons/image-2.svg';

import {
  DarxApplicationDtOsAdsDtOsAdsImageGetDto,
  DarxApplicationDtOsAdsDtOsAdsVideoGetDto,
} from '@/service/api/allApis';

type Props = {
  images: DarxApplicationDtOsAdsDtOsAdsImageGetDto[];
  videos: DarxApplicationDtOsAdsDtOsAdsVideoGetDto[];
};

const ImageSection = ({ images, videos }: Props) => {
  const { t } = useTranslation();
  const { onOpen } = useModal();

  const openImagesModal = () => onOpen('advertImages');
  const lastImage = images.filter((i) => !i.isAdvertising)[4];

  return (
    <>
      {/* Desktop / Tablet Grid */}
      <div className="hidden md:my-[28px] lg:my-[36px] w-full h-[324px] md:h-[340px] lg:h-[460px] pb-6 md:pb-0 gap-x-2 md:grid md:grid-cols-advert-detail-images-tablet lg:grid-cols-advert-detail-images-desktop grid-rows-2 md:gap-5">
        {images
          .filter((i) => !i.isAdvertising)
          .slice(0, 4)
          .map((item, index) => (
            <img
              key={index}
              onClick={openImagesModal}
              src={forceHttps(item?.largeImage)}
              alt="advert"
              width={100}
              height={100}
              loading="lazy"
              className={`cursor-pointer object-cover w-full h-full rounded-2xl first:row-span-2 rotate-${item.rotate}`}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/not-found.png';
              }}
            />
          ))}
        <RenderIf condition={!!lastImage}>
          {() => (
            <div onClick={openImagesModal} className="w-full h-full relative rounded-2xl">
              <img
                src={forceHttps(lastImage.largeImage)}
                alt="Advert"
                width={100}
                height={100}
                loading="lazy"
                className={`cursor-pointer object-cover w-full h-full rounded-2xl first:row-span-2 rotate-${lastImage.rotate}`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/not-found.png';
                }}
              />
              <div className="cursor-pointer w-full z-10 h-full flex items-center justify-center flex-col absolute left-0 top-0 bg-page-color hover:bg-[#00000060] rounded-2xl duration-150">
                <ImageIcon />
                <div className="w-full mt-4 flex flex-col items-center text-white font-bold">
                  <span>{t('general.show-all')}</span>
                  <span>{t('general.with-count', { count: images.length })}</span>
                </div>
              </div>
            </div>
          )}
        </RenderIf>
      </div>

      {/* Mobile Swiper */}
      <Swiper
        slidesPerView={1.6}
        spaceBetween={16}
        className="w-full duration-150 m-0 md:hidden"
        effect="fade"
        zoom
        modules={[Navigation, Pagination, Zoom]}
      >
        {images.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex items-center h-[220px] sm:h-[320px] swiper-zoom-container">
              <img
                src={forceHttps(item.largeImage)}
                alt="Advert"
                loading="lazy"
                onClick={() => {
                  if (!item.isAdvertising || !item.advertisingLink) {
                    openImagesModal();
                    return;
                  }
                  window.open(item.advertisingLink, '_blank');
                }}
                width={100}
                height={100}
                className={`rounded-2xl w-full h-full object-cover rotate-${item.rotate}`}
              />
              <RenderIf condition={!!item.isAdvertising}>
                <TbHandClick className="absolute top-[50%] right-[16%] w-10 h-10 text-blue-600 -rotate-12 animate-pulse" />
              </RenderIf>
            </div>
          </SwiperSlide>
        ))}
        {videos.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex items-center h-[220px] sm:h-[320px] swiper-zoom-container">
              <video
                src={forceHttps(item.video)}
                controls
                poster={images[0]?.largeImage!}
                className="rounded-2xl w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default ImageSection;
