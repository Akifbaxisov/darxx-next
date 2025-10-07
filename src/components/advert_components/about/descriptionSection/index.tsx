'use client';

import { cn, formatDate } from '@/lib/utils';
import { EyeIcon, CalendarDaysIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useLanguage } from '@/hooks/use-language';

type Props = {
  data: {
    description?: string | null;
    watchCount?: number;
    dateOrder?: string;
  };
};

const MAX_LENGTH = 200;

const AdvertAboutDescriptionSection = ({ data }: Props) => {
  const { description, watchCount, dateOrder } = data;
  const { t } = useTranslation();
  const { selectedLanguageId, selectedLanguageCode } = useLanguage();
  const [showMore, setShowMore] = useState(false);

  const isLongText = description && description.length > MAX_LENGTH;
  const toggleShowMore = () => setShowMore((prev) => !prev);

  return (
    <div className="py-[30px] print:px-3 print:mt-4 mt-10 px-5 lg:px-[35px] bg-white rounded-2xl shadow-box print:shadow-none print:border print:border-primary">
      <div className="flex flex-wrap justify-between items-center gap-y-2">
        <h3 className="text-txt-80 md:text-[28px] lg:text-[32px] font-semibold">
          {t('advert.about-advert')}
        </h3>
        <div className="flex items-center gap-x-4 text-sm text-txt-60 font-medium">
          <div className="flex items-center">
            <EyeIcon className="stroke-txt-60 w-4 h-4" />
            <span className="ml-1">
              {watchCount || 1} {t('advert.view')}
            </span>
          </div>
          <div className="flex items-center">
            <CalendarDaysIcon className="stroke-txt-60 w-4 h-4" />
            <span className="ml-1">
              {dateOrder
                ? formatDate({ inputDate: dateOrder, locale: selectedLanguageCode! })
                : '-'}
            </span>
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-dark-60 my-3 lg:my-6" />

      <p
        className={cn(
          'text-base font-medium text-dark whitespace-pre-wrap transition-all duration-300 ease-in-out',
          !showMore && 'line-clamp-3'
        )}
      >
        {description || t('advert.no-description')}
      </p>

      {isLongText && (
        <button
          onClick={toggleShowMore}
          className="mt-2 text-primary hover:underline text-sm font-medium"
        >
          {showMore ? t('advert.advert-show-less') : t('advert.advert-show-more')}
        </button>
      )}
    </div>
  );
};

export default AdvertAboutDescriptionSection;
