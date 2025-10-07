'use client';

import ButtonPrimary from '../button/primary';
import { useTranslation } from 'react-i18next';
import { usePathname } from 'next/navigation';
import { toast } from 'sonner';
import { useState } from 'react';

export default function PrintPopover() {
    const { t } = useTranslation();
    const pathname = usePathname();
    const advertId = pathname ? +(pathname.split('/').pop() ?? 0) : 0;

    const [isLoading, setIsLoading] = useState(false);

    async function handlePrint(withContact: boolean) {
        const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
        if (!BASE_URL) return;

        setIsLoading(true);
        try {
            const res = await fetch(`${BASE_URL}/api/v1/client/ads/${advertId}/pdf?withContact=${withContact}`);
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
        } catch (e: any) {
            const errorMessage =
                e?.data?.Detail ??
                e?.data?.title ??
                e?.data?.Title ??
                e?.data?.message ??
                t('general.something-went-wrong');
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="grid grid-cols-2 gap-3">
            <ButtonPrimary
                loading={isLoading}
                onClick={() => handlePrint(false)}
                text={t('advert.print')}
                className="h-14 px-4 text-[15px] w-full"
            />
            <ButtonPrimary
                text={t('advert.print-with-phone')}
                loading={isLoading}
                className="h-14 px-4 text-[15px] w-full"
                onClick={() => handlePrint(true)}
            />
        </div>
    );
}
