'use client';

import { Menu } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { PiUserCircleLight } from 'react-icons/pi';
import { CiLogout } from 'react-icons/ci';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/features/userSlice';
import Link from 'next/link';
import { paths } from '@/lib/constants/paths';

export function UserButton() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button>
        <PiUserCircleLight size={50} color="#b1924c" />
      </Menu.Button>

      <Menu.Items className="absolute right-0 mt-2 z-30 min-w-[180px] overflow-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm focus:outline-none">
        <Menu.Item>
          {({ active }) => (
            <Link
              href={paths.cabinet.main}
              className={`flex w-full items-center rounded-md p-3 text-sm transition-all ${
                active ? 'bg-brend/10' : ''
              }`}
            >
              <PiUserCircleLight size={24} color="#b1924c" />
              <p className="ml-2 text-txt-80 font-medium">{t('general.profile')}</p>
            </Link>
          )}
        </Menu.Item>

        <Menu.Item>
          {({ active }) => (
            <button
              onClick={() => dispatch(logout())}
              className={`flex w-full items-center rounded-md p-3 text-sm transition-all ${
                active ? 'bg-brend/10' : ''
              }`}
            >
              <CiLogout size={24} color="#b1924c" />
              <p className="ml-2 text-txt-80 font-medium">{t('general.logout')}</p>
            </button>
          )}
        </Menu.Item>
      </Menu.Items>
    </Menu>
  );
}
