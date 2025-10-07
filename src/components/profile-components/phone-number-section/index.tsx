'use client';

import { isValidPhoneNumber } from 'react-phone-number-input';
import { TFunction } from 'i18next';
import * as z from 'zod';
import { useState } from 'react';
import { selectUser } from '@/store/features/userSlice';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/common/form';
import { PhoneInput } from '@/components/common/phone-input';
import { RenderIf } from '@/components/common/render-if';

type PhoneFormValues = {
    phone: string;
};

const getPhoneFormSchema = (t: TFunction<'translation', undefined>) =>
    z.object({
        phone: z
            .string()
            .refine(isValidPhoneNumber, { message: t('validation.invalid-phone-number') }),
    });

type PhoneNumberSectionProps = {
    onUpdate: (formData: FormData) => void;
    isLoading: boolean;
};

export function PhoneNumberSection({ isLoading, onUpdate }: PhoneNumberSectionProps) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const { user } = useSelector(selectUser);
    const { t } = useTranslation();
    const form = useForm<PhoneFormValues>({
        resolver: zodResolver(getPhoneFormSchema(t)),
        defaultValues: {
            phone: user?.phoneNumber ?? '',
        },
    });

    function onSubmit(data: PhoneFormValues) {
        const formData = new FormData();
        formData.append('name', user?.name ?? '');
        formData.append('surname', user?.surname ?? '');
        formData.append('email', user?.email ?? '');
        formData.append('phoneNumber', data.phone);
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
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col mb-8">
                <FormField
                    disabled={!isUpdateOpen}
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem className="flex flex-col items-start max-w-[300px]">
                            <FormLabel className="text-left">{t('cabinet.phone-number')}</FormLabel>
                            <FormControl className="w-full">
                                <PhoneInput
                                    defaultCountry="AZ"
                                    international
                                    placeholder="Enter a phone number"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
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
