'use client';

import { RenderIf } from '@/components/common/render-if';
import { isInvalidValue } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

type Props = {
  addressData: {
    country: string;
    city: string;
    district?: string | null;
    metro?: string | null;
    target?: string | null;
    latitude?: string | null;
    longitude?: string | null;
  };
};

const AdvertAboutAddressSection = ({ addressData }: Props) => {
  const { t } = useTranslation();
  const { city, country, district, metro, target, latitude, longitude } = addressData;

  return (
    <div className="py-[30px] print:px-3 print:mt-4 mt-10 px-5 lg:px-[35px] bg-white rounded-2xl shadow-box print:shadow-none print:border print:border-primary">
      <h3 className="text-txt-80 md:text-[28px] lg:text-[32px] font-semibold">
        {t('advert.about-address')}
      </h3>

      <div className="w-full h-[1px] bg-dark-60 my-3 lg:my-6" />

      <div className="grid grid-cols-2 gap-4 mb-6">
        <p className="w-full flex justify-between">
          <span className="text-base text-dark font-bold">{t('general.country')}:</span>
          <span className="text-base font-medium text-dark">{country}</span>
        </p>

        <p className="w-full flex justify-between">
          <span className="text-base text-dark font-bold">{t('general.city')}:</span>
          <span className="text-base font-medium text-dark">{city}</span>
        </p>

        <RenderIf condition={!!district}>
          <p className="w-full flex justify-between">
            <span className="text-base text-dark font-bold">{t('general.district')}:</span>
            <span className="text-base font-medium text-dark">{district}</span>
          </p>
        </RenderIf>

        <RenderIf condition={!!metro}>
          <p className="w-full flex justify-between">
            <span className="text-base text-dark font-bold">{t('general.metro')}:</span>
            <span className="text-base font-medium text-dark">{metro}</span>
          </p>
        </RenderIf>

        <RenderIf condition={!!target}>
          <p className="w-full flex justify-between">
            <span className="text-base text-dark font-bold">{t('general.target')}:</span>
            <span className="text-base font-medium text-dark">{target}</span>
          </p>
        </RenderIf>
      </div>

      <div className="print:hidden h-[300px] md:h-[360px] lg:h-[500px]">
        <RenderIf condition={!isInvalidValue(latitude) && !isInvalidValue(longitude)}>
          <iframe
            title="Google Map"
            src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          />
        </RenderIf>
      </div>
    </div>
  );
};

export default AdvertAboutAddressSection;
