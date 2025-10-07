'use client';

import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import Image from 'next/image';

import ButtonOutline from '@/components/common/button/outline';
import { useSidebarContext } from '@/contexts/sidebar';
import { useModal } from '@/hooks/use-modal';
import { selectUser } from '@/store/features/userSlice';
import { RenderIf } from '@/components/common/render-if';
import { UserButton } from '@/components/common/user-button';
import { paths } from '@/lib/constants/paths';
import { ISidebarContextType } from '@/types';

import BurgerIcon from '@/assets/icons/burger.svg';
import BurgerOutlineIcon from '@/assets/icons/burger-outline.svg';
import SearchIcon from '@/assets/icons/search.svg';
import LogoImg from '@/assets/images/logo.svg';
import LightLogoImg from '@/assets/images/logo-light.svg';
import { BookmarkIcon, FilterIcon } from 'lucide-react';
import { useMobileTab } from '@/hooks/use-mobile-tab';

const Navbar = () => {
    const { user } = useSelector(selectUser);
    const { onTabChange } = useMobileTab();
    const { onOpen } = useModal();
    const { t } = useTranslation();
    const { showSidebar } = useSidebarContext() as ISidebarContextType;

    return (
        <nav
            id="navbar"
            className="bg-brend sticky top-0 md:top-4 backdrop-blur-lg md:bg-transparent z-20 py-[15px] md:pt-[34px]  mb-6 md:mb-[70px] px-5 md:px-[37px] lg:px-25 w-full mx-auto flex justify-between items-center"
        >
            <Link href={paths.advert.list} className="block md:hidden cursor-pointer">
                 <Image src={SearchIcon} alt="Search" className="fill-[#F3F4F4]" />
            </Link>
            <Link
                href={paths.home}
                onClick={() => onTabChange('home')}
                className="flex items-center gap-x-2"
            >
                <Image src={LogoImg} alt='LightLogo' className="hidden md:block" />
                <Image src={LightLogoImg} alt='LightLogo' className="block md:hidden" />
                <p className="text-white md:text-black font-newsreader text-[24px] leading-[24px] font-normal tracking-[0.04em] translate-y-0.5">
                    DARXX
                </p>
            </Link>
            <div className="hidden lg:flex items-center gap-x-1.5">
                <Link
                    href={paths.agencies.list}
                    className="text-txt p-2.5 text-base font-medium hover:text-primary duration-100"
                >
                    {t('general.agencies')}
                </Link>
                <Link
                    href={paths.residentialComplexes.list}
                    className="text-txt p-2.5 text-base font-medium hover:text-primary duration-100"
                >
                    {t('general.residential-complexes')}
                </Link>
                <Link
                    href={paths.news.list}
                    className="text-txt p-2.5 text-base font-medium hover:text-primary duration-100"
                >
                    {t('general.news')}
                </Link>
            </div>
            <div className="hidden md:flex items-center gap-x-2">
                <Link href={paths.advert.create}>
                    <ButtonOutline text={`+ ${t('general.create-advert')}`} />
                </Link>
                <ButtonOutline
                    text={<FilterIcon />}
                    disabled={false}
                    onClick={() => onOpen('advanced-filter')}
                />
                <Link href={user ? paths.cabinet.bookmark : paths.bookmarks}>
                    <ButtonOutline text={<BookmarkIcon />} />
                </Link>
                <RenderIf condition={!!user}>
                    <UserButton />
                </RenderIf>
                <RenderIf condition={!user}>
                    <ButtonOutline
                        text={t('general.login')}
                        disabled={false}
                        onClick={() => onOpen('login')}
                    />
                </RenderIf>
                <Image src={BurgerOutlineIcon} alt="BurgerOutline" className='lg:hidden cursor-pointer' onClick={showSidebar} />
            </div>
            <Image src={BurgerOutlineIcon} alt='BurgerIcon' className='cursor-pointer block md:hidden' onClick={showSidebar} />
        </nav>
    );
};

export default Navbar;
