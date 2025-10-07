'use client';

import ShareSocialMedia from '@/components/common/share-social';
import { useTranslation } from 'react-i18next';

const AdvertAboutShareSection = () => {
    const { t } = useTranslation();
    return (
        <div className="mt-5 p-[25px] shadow-box rounded-xl">
            <h4 className="text-center text-xl font-bold">{t('advert.share-advert')}</h4>
            <div className="w-full h-[1px] bg-dark-20 my-2" />
            <div className="max-w-[280px] mx-auto mt-4">
                <ShareSocialMedia />
            </div>
        </div>
    );
};

export default AdvertAboutShareSection;
