'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import ProfileIcon from 'assets/icons/profile.svg';
import HomeIcon from 'assets/icons/home-outline.svg';
import AgencyIcon from 'assets/icons/agency.svg';
import MyAdvertsIcon from 'assets/icons/adverts.svg';
import BookmarkIcon from 'assets/icons/bookmark.svg';
import PlanIcon from 'assets/icons/plan.svg';
import LogOutIcon from 'assets/icons/logout.svg';
import { logout, selectUser } from '@/store/features/userSlice';
import { paths } from '@/lib/constants/paths';
import { useTranslation } from 'react-i18next';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/avatar';
import { UserType } from '@/types';
import { RenderIf } from '@/components/common/render-if';
import { forceHttps } from '@/lib/utils';

const ProfileNavigation = () => {
  const activeTabRef = useRef<HTMLAnchorElement>(null);
  const { user } = useSelector(selectUser);
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { t } = useTranslation();

  const { name, surname, image, userType, agencyName } = user ?? {};
  const isAgency = userType === UserType.AGENCY;

  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, []);

  const fullName = isAgency ? agencyName : `${name} ${surname}`;
  const avatarFallback = isAgency ? agencyName?.[0] : `${name?.[0]}${surname?.[0]}`;

  const getLinkClass = (linkPath: string) =>
    `min-w-fit cursor-pointer flex items-center gap-x-3 p-2.5 text-dark text-base ${
      pathname === linkPath
        ? 'border-b-[3px] md:border-none border-brend md:bg-brend-20'
        : 'hover:bg-dark-05'
    }`;

  return (
    <div className="w-full md:py-5 md:px-2.5 md:border border-dark-20 sticky top-28">
      <div className="flex gap-x-4 items-center">
        <Avatar>
          <AvatarImage src={forceHttps(image)} alt="profile-image" />
          <AvatarFallback>{avatarFallback}</AvatarFallback>
        </Avatar>
        <p className="text-black text-base md:text-xl font-bold">{fullName}</p>
      </div>

      <div className="pb-2 md:mt-8 overflow-auto flex md:flex-col gap-x-4 md:gap-y-1 lg:gap-y-2 border-b border-brend-20 md:border-none select-none">
        <Link href={paths.cabinet.main} ref={pathname === '/cabinet' ? activeTabRef : null} className={getLinkClass('/cabinet')}>
          <HomeIcon className="h-6 w-6" />
          {t('cabinet.navigation.main')}
        </Link>

        <Link
          href={paths.cabinet.profile}
          ref={pathname === '/cabinet/profile' ? activeTabRef : null}
          className={getLinkClass('/cabinet/profile')}
        >
          {isAgency ? (
            <>
              <AgencyIcon className="h-6 w-6" />
              {t('cabinet.navigation.agency')}
            </>
          ) : (
            <>
              <ProfileIcon className="h-6 w-6" />
              {t('cabinet.navigation.profile')}
            </>
          )}
        </Link>

        <Link
          href={paths.cabinet.advert}
          ref={pathname === '/cabinet/advert' ? activeTabRef : null}
          className={getLinkClass('/cabinet/advert')}
        >
          <MyAdvertsIcon className="h-6 w-6" />
          {t('cabinet.navigation.adverts')}
        </Link>

        <Link
          href={paths.cabinet.bookmark}
          ref={pathname === '/cabinet/bookmark' ? activeTabRef : null}
          className={getLinkClass('/cabinet/bookmark')}
        >
          <BookmarkIcon className="h-6 w-6" />
          {t('cabinet.navigation.bookmarks')}
        </Link>

        <RenderIf condition={isAgency}>
          <Link
            href={paths.cabinet.plan}
            ref={pathname === '/cabinet/plan' ? activeTabRef : null}
            className={getLinkClass('/cabinet/plan')}
          >
            <PlanIcon className="h-6 w-6" />
            {t('cabinet.navigation.plans')}
          </Link>
        </RenderIf>

        <button
          onClick={() => dispatch(logout())}
          className="cursor-pointer flex items-center gap-x-3 p-2.5 text-dark text-base hover:bg-dark-05"
        >
          <LogOutIcon className="h-6 w-6" />
          {t('cabinet.navigation.logout')}
        </button>
      </div>
    </div>
  );
};

export default ProfileNavigation;
