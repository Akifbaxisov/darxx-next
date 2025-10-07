import ButtonOutline from '@/components/common/button/outline';
import InputUnderline from '@/components/common/input/underline';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { TFunction } from 'i18next';
import { usePostApiV1ClientIdentityRegisterMutation } from '@/service/api/allApis';
import { toast } from 'sonner';
import { PhoneInput } from '@/components/common/phone-input';
import { paths } from '@/lib/constants/paths';
import { useModal } from '@/hooks/use-modal';
import { useEffect, useState } from 'react';
import { parsePhoneNumberFromString, isValidPhoneNumber } from 'libphonenumber-js';

interface RegisterProps {
    onLoginOpen: () => void;
}

type FormValues = {
    name: string;
    surname: string;
    email?: string;
    phoneNumber: string;
    countryCode: string;
};

const getSchema = (t: TFunction<'translation', undefined>): yup.ObjectSchema<FormValues> =>
    yup.object({
        name: yup.string().required(t('validation.field-required', { field: t('auth.name') })),
        surname: yup.string().required(t('validation.field-required', { field: t('auth.surname') })),
        email: yup.string().when('countryCode', {
            is: (code: string) => code !== '+994',
            then: (schema) =>
                schema
                    .required(t('validation.field-required', { field: t('auth.email') }))
                    .email(t('validation.invalid-field', { field: t('auth.email') })),
            otherwise: (schema) => schema.notRequired(),
        }),
        phoneNumber: yup
            .string()
            .required(t('validation.field-required', { field: t('auth.phone-number') })),
        countryCode: yup
            .string()
            .required(t('validation.field-required', { field: 'Country code' })),
    });

const Register = ({ onLoginOpen }: RegisterProps) => {
    const { onClose } = useModal();
    const [registerMutation, { isLoading }] = usePostApiV1ClientIdentityRegisterMutation();
    const { t } = useTranslation();
    const [showEmail, setShowEmail] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: yupResolver(getSchema(t)),
        defaultValues: {
            name: '',
            surname: '',
            email: '',
            phoneNumber: '',
            countryCode: '+994',
        },
    });

    const countryCode = watch('countryCode');

    useEffect(() => {
        setShowEmail(countryCode !== '+994');
    }, [countryCode]);

    const onSubmit: SubmitHandler<FormValues> = async (values) => {
        registerMutation({
            darxApplicationDtOsIdentityDtOsRegisterDto: {
                name: values.name,
                surname: values.surname,
                phoneNumber: values.phoneNumber,
                CountryCode: values.countryCode,
                email: values.email,
            },
        })
            .unwrap()
            .then(() => {
                toast.success(t('auth.register-success'));
                onLoginOpen();
            })
            .catch((e) => {
                const errorMessage = e?.data?.title ?? t('general.something-went-wrong');
                toast.error(errorMessage);
            });
    };

    return (
        <div className="w-[360px] flex flex-col items-center border border-dark-20 py-[30px] px-10">
            <h2 className="text-[32px] font-bold text-txt">{t('auth.register')}</h2>
            <div className="mt-5 mb-8 flex items-center gap-x-3">
                <p className="text-sm text-txt-60 font-medium">
                    {t('auth.already-have-an-account')}
                </p>
                <Link href={paths.login} onClick={onLoginOpen} className="text-brend text-sm font-semibold underline hover:text-primary">
                    {t('auth.login')}
                </Link>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-y-4">
                <InputUnderline
                    placeholder={t('auth.name')}
                    {...register('name')}
                    error={errors.name?.message}
                />
                <InputUnderline
                    placeholder={t('auth.surname')}
                    {...register('surname')}
                    error={errors.surname?.message}
                />

                {showEmail && (
                    <InputUnderline
                        placeholder={t('auth.email')}
                        {...register('email')}
                        error={errors.email?.message}
                    />
                )}

                <div>
                    <PhoneInput
                        defaultCountry="AZ"
                        international
                        placeholder="Enter phone number"
                        onChange={(value: string) => {
                            const phoneNumber = parsePhoneNumberFromString(value);
                            if (!phoneNumber || !isValidPhoneNumber(value)) {
                                setValue('phoneNumber', '', { shouldValidate: true });
                                setValue('countryCode', '', { shouldValidate: true });
                                return;
                            }
                            setValue('phoneNumber', phoneNumber.nationalNumber, {
                                shouldValidate: true,
                            });
                            setValue('countryCode', '+' + phoneNumber.countryCallingCode, {
                                shouldValidate: true,
                            });
                        }}
                    />
                    <p className="text-red-600 text-xs h-4 mt-1">{errors.phoneNumber?.message}</p>
                </div>

                <ButtonOutline
                    type="submit"
                    loading={isLoading}
                    text={t('auth.register')}
                    className="rounded-sm text-txt-60 disabled:hover:text-txt-60 border border-txt-60"
                />

                <p className="text-txt-60 text-xs font-medium -mt-2">
                    {t('auth.aggree-to-the-terms-of-use-1')}{' '}
                    <Link
                        href={paths.userAgreement}
                        onClick={onClose}
                        className="underline hover:text-dark duration-75"
                    >
                        {t('auth.aggree-to-the-terms-of-use-2')}
                    </Link>{' '}
                    {t('auth.aggree-to-the-terms-of-use-3')}
                </p>

                <p className="text-txt-60 text-xs font-medium -mt-2">
                    {t('auth.aggree-tos-consent-1')}{' '}
                    <Link
                        href={paths.advertRules}
                        onClick={onClose}
                        className="underline text-red-500 hover:text-dark duration-75"
                    >
                        {t('auth.aggree-tos-consent-2')}
                    </Link>{' '}
                    {t('auth.aggree-tos-consent-3')}
                </p>
            </form>
        </div>
    );
};

export default Register;
