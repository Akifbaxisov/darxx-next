'use client'

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

import Hashtaghome from '@/components/common/hastag-home';
import SEO from '@/components/common/seo';
import Filter from '@/components/filter';
import LandingSlider from '@/components/home_components/landing-slider';
import PremiumAdvertSlider from '@/components/home_components/premium-advert-slider';
import TopAdvertisings from '@/components/home_components/top-advertisings';
import PremiumAdverts from '@/components/home_components/premium-adverts';
import VipAdverts from '@/components/home_components/vip-adverts';
import AllAdverts from '@/components/home_components/all-adverts';
import MobileLoginTab from '@/layout/mobile/login-tab';
import MobileRegisterTab from '@/layout/mobile/register-tab';
import MobileCreateAdverTab from '@/layout/mobile/create-advert-tab';
import { useMobileTab } from '@/hooks/use-mobile-tab';
import { useLanguage } from '@/hooks/use-language';
import { i18n } from '@/lib/i18n';

const HomePage = () => {
  const { tab, onTabChange } = useMobileTab();
  const router = useRouter();
  const { t } = useTranslation();
  const { selectedLanguageId } = useLanguage();

const languageMap: Record<string, string> = {
  '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az-AZ',
  '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru-RU',
  '7caf7984-04ce-4e35-b307-08dccab3297f': 'en-US',
};

const lang = selectedLanguageId ? languageMap[selectedLanguageId] ?? 'en-US' : 'en-US';
  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang]);


  const onSizeChange = useCallback(() => {
    if (window.innerWidth >= 925 && tab !== 'home') {
      onTabChange('home');
    }
  }, [tab, onTabChange]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    window.addEventListener('resize', onSizeChange);
    return () => window.removeEventListener('resize', onSizeChange);
  }, [tab, onSizeChange]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const requireAuth = searchParams.get('require-auth');
    const payment = searchParams.get('payment');

    if (window.innerWidth < 925 && requireAuth) {
      onTabChange('login');

      searchParams.delete('require-auth');
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      router.replace(newUrl);
    }

    if (payment) {
      if (payment === 'success') toast.success(t('general.payment-success'));
      else toast.error(t('general.payment-failed'));

      searchParams.delete('payment');
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      router.replace(newUrl);
    }
  }, [router, t, onTabChange]);

  return (
    <div>
      <SEO
        title={t('home.page-title')}
        description={t('home.page-description')}
        url="https://darxx.az"
        image="https://darxx.az/logo.png"
        lang={lang}
      />

      {tab === 'home' && (
        <>
          <TopAdvertisings />
          <div className="absolute top-0 left-0 w-full h-[900px] bg-home-small md:bg-home" />
          <div className="md:w-[925px] lg:w-[1070px] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-[525px_340px] lg:grid-cols-[600px_400px] justify-between items-start gap-x-5 lg:gap-x-[30px] lg:mb-[80px] md:mb-[70px]">
            <div>
              <Hashtaghome
                label={t('general.residential-complexes')}
                className="pl-5 mb-3 md:mb-3 lg:mb-[14px] text-white md:text-brend"
              />
              <LandingSlider />
            </div>
            <div className="hidden md:block bg-white rounded-2xl shadow-[1px_4px_16px_0px_#00000026] pt-2.5 pb-10 mt-8">
              <Filter />
            </div>
          </div>

          <PremiumAdvertSlider />
          <PremiumAdverts />
          <VipAdverts />
          <AllAdverts />
        </>
      )}

      {tab === 'login' && <MobileLoginTab />}
      {tab === 'register' && <MobileRegisterTab />}
      {tab === 'createAdvert' && <MobileCreateAdverTab />}
    </div>
  );
};

export default HomePage;
