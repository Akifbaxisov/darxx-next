'use client';

import { useEffect } from 'react';
import advertisementTempImg from '@/assets/images/temp-5.png';
import Modal from '@/components/common/modal';
import Login from '@/components/login';
import { useModal } from '@/hooks/use-modal';
import { forceHttps } from '@/lib/utils';
import { useAppSelector } from '@/store';
import { SettingsItemKey } from '@/types';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';

const LoginModal = () => {
    const { isOpen, type, onClose, onOpen } = useModal();
    const settings = useAppSelector((state) => state.settingsState.settings);
    const advertisingImageUrl = settings?.find(
        (i) => i.key === SettingsItemKey.LOGIN_PAGE_IMAGE
    )?.value;

    const searchParams = useSearchParams();
    const router = useRouter();

    const requireAuth = !!searchParams?.get('require-auth');
    const isModalOpen = isOpen && type === 'login';

    useEffect(() => {
        if (window.innerWidth >= 925 && requireAuth && searchParams) {
            onOpen('login');
            // Search params-dan 'require-auth' silmək
            const params = new URLSearchParams(searchParams.toString());
            params.delete('require-auth');
            router.replace(`${window.location.pathname}?${params.toString()}`);
        }
    }, [requireAuth, onOpen, router, searchParams]);

    return (
        <Modal
            isOpen={isModalOpen}
            onClose={onClose}
            modalContainerClassName="hidden md:flex"
            modalClassName="md:w-[925px] lg:w-[1080px] py-[50px] md:px-[50px] lg:px-[100px] bg-white flex justify-between items-center rounded-[16px]"
        >
            <Login onRegisterOpen={() => onOpen('register')} onLoginClose={onClose} />
            <Image
                src={advertisingImageUrl ? forceHttps(advertisingImageUrl) : advertisementTempImg}
                alt="advertisement"
                height={400}
                width={400}
                className="md:w-[350px] lg:w-[400px] h-full md:min-h-[360px] lg:min-h-[400px] object-cover"
            />
        </Modal>
    );
};

export default LoginModal;
