'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/common/form';
import { Input } from '@/components/common/input/default';
import { RenderIf } from '@/components/common/render-if';
import { TFunction } from 'i18next';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/features/userSlice';
import * as z from 'zod';

type EmailFormValues = {
    email: string;
};

const getEmailFormSchema = (t: TFunction<'translation', undefined>) =>
    z.object({
        email: z.string().email(t('validation.invalid-email')),
    });

type EmailSectionProps = {
    onUpdate: (formData: FormData) => void;
    isLoading: boolean;
};

export function EmailSection({ isLoading, onUpdate }: EmailSectionProps) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const { user } = useSelector(selectUser);
    const { t } = useTranslation();
    const form = useForm<EmailFormValues>({
        resolver: zodResolver(getEmailFormSchema(t)),
        defaultValues: {
            email: user?.email ?? '',
        },
    });

    function onSubmit(data: EmailFormValues) {
        const formData = new FormData();
        formData.append('name', user?.name ?? '');
        formData.append('surname', user?.surname ?? '');
        formData.append('email', data.email);
        formData.append('phoneNumber', user?.phoneNumber ?? '');
        formData.append('agencyName', user?.agencyName ?? '');
        formData.append('agencyDescription', user?.agencyDescription ?? '');
        formData.append('whatsappPhoneNumber', user?.whatsappPhoneNumber ?? '');
        formData.append('telegramUserName', user?.telegramUserName ?? '');
        onUpdate(formData);
    }

    function onClose() {
        setIsUpdateOpen(false);
        form.reset();
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col">
                <FormField
                    disabled={!isUpdateOpen}
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="flex flex-col items-start max-w-[300px]">
                            <FormLabel className="text-left">{t('auth.email')}</FormLabel>
                            <FormControl className="w-full">
                                <Input
                                    {...field}
                                    placeholder={t('auth.email')}
                                    className="rounded-none focus-visible:ring-transparent"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <RenderIf condition={!isUpdateOpen}>
                    <button
                        type="button"
                        disabled={isLoading}
                        onClick={() => setIsUpdateOpen(true)}
                        className="mt-2 text-left text-base font-semibold text-brend hover:underline disabled:opacity-50"
                    >
                        {t('general.update')}
                    </button>
                </RenderIf>
                <RenderIf condition={isUpdateOpen}>
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="mt-2 text-left text-base font-semibold text-brend hover:underline disabled:opacity-50"
                        >
                            {t('general.update')}
                        </button>
                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={onClose}
                            className="mt-2 text-left text-base font-semibold text-black/50 hover:underline disabled:opacity-50"
                        >
                            {t('general.cancel')}
                        </button>
                    </div>
                </RenderIf>
            </form>
        </Form>
    );
}
