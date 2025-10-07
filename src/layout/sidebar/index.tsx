'use client';

import ChangeLanguage from '@/components/common/change-language';
import { useSidebarContext } from '@/contexts/sidebar';
import { paths } from '@/lib/constants/paths';
import { cn } from '@/lib/utils';
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon, XIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FiPhone } from 'react-icons/fi';
import { IoMailOpenOutline } from 'react-icons/io5';
import Link from 'next/link';
import { ISidebarContextType } from '@/types';

const Sidebar = () => {
    const { t } = useTranslation();
    const { isSidebarOpen, closeSidebar } = useSidebarContext() as ISidebarContextType;

    return (
        <div
            id="sidebar"
            className={cn(
                'lg:hidden fixed top-0 w-[50vw] min-w-[280px] max-w-[360px] h-screen bg-white overflow-auto pt-[70px] pb-10 px-9 z-40',
                isSidebarOpen ? 'right-0' : '-right-[100%]',
            )}
            style={{ transition: '0.5s right' }}
            onClick={(e) => e.stopPropagation()}
        >
            <XIcon className="lg:hidden cursor-pointer ml-auto w-8 h-8" onClick={closeSidebar} />

            <div className="mt-[70px]">
                {[ 
                    { href: paths.agencies.list, label: t('general.agencies') },
                    { href: paths.residentialComplexes.list, label: t('general.residential-complexes') },
                    { href: paths.news.list, label: t('general.news') },
                    { href: paths.userAgreement, label: t('general.user-agreement') }
                ].map((item, index) => (
                    <div key={index}>
                        <Link
                            href={item.href}
                            onClick={closeSidebar}
                            className="py-2 my-2 ml-3.5 md:ml-5 lg:ml-[29px] w-full block text-txt text-[18px] md:text-[20px] lg:text-[24px] font-medium"
                        >
                            {item.label}
                        </Link>
                        <div className="w-full h-[1px] bg-dark-60" />
                    </div>
                ))}

                <ul className="flex justify-around gap-y-5 text-[15px] mt-6">
                    <li className="cursor-pointer duration-100 flex gap-x-2.5 items-center text-brend font-medium">
                        <Link href="https://www.facebook.com/share/16KmBfS5fp/?mibextid=wwXIfr" target="_blank">
                            <FacebookIcon />
                        </Link>
                    </li>
                    <li className="cursor-pointer duration-100 flex gap-x-2.5 items-center text-brend font-medium">
                        <Link href="https://www.instagram.com/darxx.az?igsh=MTA3Mnh6NXQ0dXp3ag==" target="_blank">
                            <InstagramIcon />
                        </Link>
                    </li>
                    <li className="cursor-pointer duration-100 flex gap-x-2.5 items-center text-brend font-medium">
                        <Link href="https://x.com/GroupDarxx" target="_blank">
                            <TwitterIcon />
                        </Link>
                    </li>
                    <li className="cursor-pointer duration-100 flex gap-x-2.5 items-center text-brend font-medium">
                        <Link href="https://www.linkedin.com/in/darxx-group-51b484165" target="_blank">
                            <LinkedinIcon />
                        </Link>
                    </li>
                </ul>

                <div className="mt-8 text-brend flex flex-col gap-y-3 text-center">
                    <p className="flex items-center gap-x-3 justify-center">
                        <FiPhone />
                        <a href="tel:+994553087001">994(55) 308-70-01</a>
                    </p>
                    <p className="flex items-center gap-x-3 justify-center">
                        <FiPhone />
                        <a href="tel:+994993087001">994(99) 308-70-01</a>
                    </p>
                    <p className="flex items-center gap-x-2 justify-center">
                        <IoMailOpenOutline className="w-5 h-5 fill-brend" />
                        <a href="mailto:info@darxx.az">info@darxx.az</a>
                    </p>
                </div>

                <div className="flex justify-center mt-8">
                    <ChangeLanguage />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
