'use client';

import React from 'react';
import Modal from '@/components/common/modal';
import { useModal } from '@/hooks/use-modal';

import AdvertOperations from '../operations';
import AdvertImagesModalSlider from './slide';
import {
  DarxApplicationDtOsAdsDtOsAdsImageGetDto,
  DarxApplicationDtOsAdsDtOsAdsVideoGetDto,
} from '@/service/api/allApis';

type Props = {
  images: DarxApplicationDtOsAdsDtOsAdsImageGetDto[];
  videos: DarxApplicationDtOsAdsDtOsAdsVideoGetDto[];
};

const AdvertImagesModal = ({ images, videos }: Props) => {
  const { isOpen, type, onClose } = useModal();
  const isModalOpen = isOpen && type === 'advertImages';

  return (
    <Modal
      onClose={onClose}
      isOpen={isModalOpen}
      modalClassName="w-full h-full bg-black p-0 md:pt-0 md:pb-0 md:px-0 lg:px-0 rounded-none"
    >
      {/* Mobile */}
      <div className="block lg:hidden absolute top-4 left-4 z-20">
        <AdvertOperations />
      </div>

      {/* Desktop */}
      <div className="hidden lg:block absolute top-1 right-16 z-20">
        <AdvertOperations />
      </div>

      <AdvertImagesModalSlider images={images} videos={videos} />
    </Modal>
  );
};

export default AdvertImagesModal;
