'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import HomeIcon from '@/assets/icons/home-rounded.svg';
import BookmarkIcon from '@/assets/icons/bookmark.svg';
import SubtractIcon from '@/assets/icons/subtract.svg';
import SearchIcon from '@/assets/icons/search.svg';
import ProfileIcon from '@/assets/icons/profile.svg';

import { paths } from '@/lib/constants/paths';
import { cn } from '@/lib/utils';
import { MobileTab, useMobileTab } from '@/hooks/use-mobile-tab';
import { selectUser } from '@/store/features/userSlice';

const MobileNavigation = () => {
  const { tab, onTabChange } = useMobileTab();
  const { user } = useSelector(selectUser);
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  const onTabClick = (selectedTab: MobileTab) => {
    onTabChange(selectedTab);
    router.push('/');
  };

  return (
    <div
      id="mobile-navigation"
      className="md:hidden fixed bottom-0 left-0 w-full h-[76px] px-2 sm:px-5 pt-4 pb-3 z-30 bg-white flex gap-x-[4.5px] items-center"
      style={{ boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.25)' }}
    >
      <button
        className={cn(
          'flex flex-col w-full gap-y-2 justify-center items-center',
          tab === 'home' ? 'fill-brend text-brend' : 'fill-txt-60 text-txt-60'
        )}
        onClick={() => onTabClick('home')}
      >
        <HomeIcon className="fill-inherit" />
        <span className="text-[10px] font-medium uppercase">{t('general.more')}</span>
      </button>
      <div className="h-[44px] w-[1px] bg-dark-20" />

      <Link
        href={user ? paths.cabinet.bookmark : paths.bookmarks}
        className={cn(
          'flex flex-col w-full gap-y-2 justify-center items-center',
          [paths.bookmarks, paths.cabinet.bookmark].includes(pathname ?? '')
            ? 'fill-brend text-brend'
            : 'fill-txt-60 text-txt-60'
        )}
      >
        <BookmarkIcon className="fill-inherit" />
        <span className="text-[10px] font-medium uppercase">{t('general.bookmarks')}</span>
      </Link>
      <div className="h-[44px] w-[1px] bg-dark-20" />

      <button
        className={cn(
          'flex flex-col w-full gap-y-[5px] justify-center items-center',
          tab === 'createAdvert' ? 'fill-brend text-brend' : 'fill-txt-60 text-txt-60'
        )}
        onClick={() => onTabChange('createAdvert')}
      >
        <SubtractIcon className="fill-inherit" />
        <span className="text-[10px] font-medium uppercase">{t('general.new-advert')}</span>
      </button>
      <div className="h-[44px] w-[1px] bg-dark-20" />

      <Link
        href={paths.advert.list}
        className={cn(
          'flex flex-col w-full gap-y-2 justify-center items-center',
          pathname === paths.advert.list
            ? 'fill-brend text-brend'
            : 'fill-txt-60 text-txt-60'
        )}
      >
        <SearchIcon className="fill-inherit w-[22px] h-[22px]" />
        <span className="text-[10px] font-medium uppercase">{t('general.search')}</span>
      </Link>
      <div className="h-[44px] w-[1px] bg-dark-20" />

      <button
        className={cn(
          'flex flex-col w-full gap-y-2 justify-center items-center',
          ['login', 'register', 'profile'].includes(tab)
            ? 'fill-brend text-brend'
            : 'fill-txt-60 text-txt-60'
        )}
        onClick={() => {
          if (user) {
            router.push(paths.cabinet.main);
          } else {
            onTabChange('login');
          }
        }}
      >
        <ProfileIcon className="fill-inherit w-[22px] h-[22px]" />
        <span className="text-[10px] font-medium uppercase">{t('general.cabinet')}</span>
      </button>
    </div>
  );
};

export default MobileNavigation;
