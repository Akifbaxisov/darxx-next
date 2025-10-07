'use client';

import { useEffect, useRef, useState } from 'react';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Dialog } from '@headlessui/react';
import { IoClose } from 'react-icons/io5';
import { DarxApplicationDtOsAdsDtOsAdsGetDto } from '@/service/api/allApis';
import { formatPhoneNumber } from 'react-phone-number-input';
import { useTranslation } from 'react-i18next';

interface Props {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
}

const MobilePhoneFloatingButton = ({ advert }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showButton, setShowButton] = useState(true);
    const lastScrollY = useRef(0);
    const { t } = useTranslation();

    const phone1 = advert.phoneNumber;
    const phone2 = advert.phoneNumber_02;

    const cleanPhone = (phone: string) => phone.replace(/[^0-9]/g, '');

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 500 && currentScrollY > lastScrollY.current) {
                setShowButton(false);
            } else {
                setShowButton(true);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {showButton && (
                <div className="fixed bottom-20 right-4 z-50 md:hidden">
                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-primary text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl relative"
                    >
                        <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <FaPhone className="text-xl relative z-10" />
                    </button>
                </div>
            )}

            <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
                <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Dialog.Panel className="relative bg-white rounded-lg max-w-sm w-full p-5 pt-10 space-y-4">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-2 right-2 text-gray-600 hover:text-black"
                        >
                            <IoClose className="text-2xl" />
                        </button>

                        <Dialog.Title className="text-lg font-semibold text-center mt-1 pt-0">
                            {t('advert.show-mobile-phone-number')}
                        </Dialog.Title>

                        {phone1 && (
                            <a
                                href={`tel:${phone1}`}
                                className="w-full block bg-primary text-white py-3 rounded-md text-center font-semibold flex items-center justify-center gap-2"
                            >
                                <FaPhone />
                                {formatPhoneNumber(phone1)}
                            </a>
                        )}

                        {phone2 && (
                            <a
                                href={`https://wa.me/${cleanPhone(phone2)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full block bg-green-600 text-white py-3 rounded-md text-center font-semibold flex items-center justify-center gap-2"
                            >
                                <FaWhatsapp />
                                {formatPhoneNumber(phone2)}
                            </a>
                        )}
                    </Dialog.Panel>
                </div>
            </Dialog>
        </>
    );
};

export default MobilePhoneFloatingButton;
