'use client';

import React from 'react';
import AdvertOperations from '../operations';
import { RenderIf } from '@/components/common/render-if';
import { ADVERT_STATUS } from '@/types';
import { advertStatusOptions } from '@/layout/advert-form/constants';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

type Props = {
  data: {
    title: string;
    type: string;
    status: ADVERT_STATUS;
  };
  isOwner: boolean;
};

const AdvertHeader = ({ data, isOwner }: Props) => {
  const { title, type, status } = data;
  const { t } = useTranslation();

  const statusLabel = advertStatusOptions.find((i) => i.value === status)?.label;

  return (
    <header>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-3">
          <h3 className="text-brend font-bold tracking-[1.92px] uppercase">#{type}</h3>
          <RenderIf condition={isOwner && !!statusLabel}>
            <span
              className={cn(
                'text-xs font-medium px-2 py-1 rounded border whitespace-nowrap',
                status === ADVERT_STATUS.Pending &&
                  'bg-yellow-100 text-yellow-800 border-yellow-300',
                status === ADVERT_STATUS.Active &&
                  'bg-green-100 text-green-800 border-green-400',
                (status === ADVERT_STATUS.Expired || status === ADVERT_STATUS.Rejected) &&
                  'bg-red-100 text-red-800 border-red-400',
              )}
            >
              {t(statusLabel!)}
            </span>
          </RenderIf>
        </div>
        <AdvertOperations showUpdateLink={!!isOwner && status !== ADVERT_STATUS.Pending} />
      </div>
      <h1 className="text-base md:text-[24px] lg:text-[32px] md:leading-[32px] lg:leading-[40px] font-bold text-txt-60 md:w-[644px] my-2">
        {title}
      </h1>
    </header>
  );
};

export default AdvertHeader;
