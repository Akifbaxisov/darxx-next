'use client';

import React from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { SubmitHandler, useForm } from 'react-hook-form';
import { TFunction } from 'i18next';
import * as yup from 'yup';

import InputUnderline from '@/components/common/input/underline';
import ButtonPrimary from '@/components/common/button/primary';
import { selectUser, setAccessToken } from '@/store/features/userSlice';
import CabinetLayout from '../layout';

import { PASSWORD_REGEX } from '@/lib/constants';
import { usePutApiV1ClientIdentityUpdateMutation } from '@/service/api/allApis';
import { toast } from 'sonner';
import { TTokenResponse } from '@/types';
import token from '@/lib/token';
import { REFRESH_TOKEN_KEY } from '@/lib/constants/keys';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/common/avatar';
import { PhoneNumberSection } from '@/components/profile-components/phone-number-section';
import { EmailSection } from '@/components/profile-components/email-section';
import { RenderIf } from '@/components/common/render-if';
import TextAreaUnderline from '@/components/common/textarea/underline';
import { PhoneInput } from '@/components/common/phone-input';
import { forceHttps } from '@/lib/utils';

type FormValues = {
    name: string;
    surname: string;
    password?: string;
    email?: string;
    oldPassword?: string;
    confirmedPassword?: string;
    file?: File | null;
    agencyName?: string;
    agencyDescription?: string;
    whatsappPhoneNumber?: string;
    telegramUserName?: string;
};

const getSchema = (t: TFunction<'translation', undefined>, isAgency: boolean) =>
    yup
        .object()
        .shape(
            {
                file: yup.mixed<File>().nullable(),
                email: yup.string().email(t('auth.invalid-email')),
                name: yup
                    .string()
                    .required(t('validation.field-required', { field: t('auth.name') })),
                surname: yup
                    .string()
                    .required(t('validation.field-required', { field: t('auth.surname') })),

                password: yup.string().when('password', (val) => {
                    if (!!val?.length && !!val[0]?.length) {
                        return yup.string().matches(PASSWORD_REGEX, t('auth.invalid-password'));
                    } else {
                        return yup.string().notRequired();
                    }
                }),
                oldPassword: yup.string().when('password', (val) => {
                    if (!!val?.length && !!val[0]?.length) {
                        return yup
                            .string()
                            .required(
                                t('validation.field-required', { field: t('auth.old-password') }),
                            );
                    } else {
                        return yup.string().notRequired();
                    }
                }),
                confirmedPassword: yup
                    .string()
                    .optional()
                    .oneOf([yup.ref('password')], t('auth.passwords-dont-match')),
                agencyName: isAgency
                    ? yup
                        .string()
                        .required(
                            t('validation.field-required', { field: t('auth.agency-name') }),
                        )
                    : yup.string().optional(),
                agencyDescription: isAgency
                    ? yup.string().required(
                        t('validation.field-required', {
                            field: t('auth.agency-description'),
                        }),
                    )
                    : yup.string().optional(),
                whatsappPhoneNumber: yup.string().optional(),
                telegramUserName: yup.string().optional(),
            },
            [['password', 'password']],
        )
        .required();

const CabinetProfilePage = () => {
    const { user } = useSelector(selectUser);
    const { t } = useTranslation();
    const {
        name = '',
        surname = '',
        email,
        image,
        userType,
        agencyName,
        agencyDescription,
        whatsappPhoneNumber,
        telegramUserName,
    } = user ?? {};
    const [userUpdateMutation, { isLoading }] = usePutApiV1ClientIdentityUpdateMutation();
    const isAgency = userType === 'Agency';
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<FormValues>({
        defaultValues: {
            file: null,
            name,
            surname,
            email,
            oldPassword: '',
            password: '',
            confirmedPassword: '',
            agencyName,
            agencyDescription,
            whatsappPhoneNumber,
            telegramUserName,
        },
        resolver: yupResolver(getSchema(t, isAgency)),
    });

    const watchFile = watch('file');

    const onSubmit: SubmitHandler<FormValues> = (values) => {
        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('surname', values.surname);
        formData.append('email', values.email ?? '');
        formData.append('phoneNumber', user?.phoneNumber ?? '');
        if (values.password) {
            formData.append('password', values.password);
        }
        if (values.oldPassword) {
            formData.append('oldPassword', values.oldPassword);
        }
        if (values.confirmedPassword) {
            formData.append('confirmedPassword', values.confirmedPassword);
        }
        if (values.file) {
            formData.append('file', values.file);
        }
        if (values.agencyName) {
            formData.append('agencyName', values.agencyName);
        }
        if (values.agencyDescription) {
            formData.append('agencyDescription', values.agencyDescription);
        }

        if (values.whatsappPhoneNumber && values.whatsappPhoneNumber.length > 5) {
            formData.append('whatsappPhoneNumber', values.whatsappPhoneNumber);
        }
        if (values.telegramUserName) {
            formData.append('telegramUserName', values.telegramUserName);
        }

        handleUpdateMutation(formData);
    };

    function handleUpdateMutation(formData: FormData) {
        userUpdateMutation({
            body: formData as any,
        })
            .unwrap()
            .then((data) => {
                const { accessToken, refreshToken, token: accToken } = data as TTokenResponse;
                dispatch(setAccessToken(accessToken || accToken));
                token.setToken(REFRESH_TOKEN_KEY, refreshToken);
                toast.success(t('general.updated'));
            })
            .catch((e) => {
                const errorMessage =
                    e?.data?.title ?? e?.data?.Title ?? t('general.something-went-wrong');
                toast.error(errorMessage);
            });
    }

    return (
        <CabinetLayout>
            <div className="grid grid-cols-1 md:grid-cols-7 gap-5 mt-6 md:mt-0">
                <div className="md:col-span-4 py-5 px-3 lg:px-5 border border-dark-20">
                    <div className="flex gap-x-4 items-center">
                        <Avatar>
                            <AvatarImage src={forceHttps(image)} alt="profile-image" />
                            <AvatarFallback>{`${name[0]}${surname[0]}`}</AvatarFallback>
                        </Avatar>
                        <p className="text-black text-base md:text-xl ">
                            {name} {surname}
                        </p>
                    </div>
                    <label
                        htmlFor="profile-image-file-input"
                        className="cursor-pointer inline-block my-3 md:my-6 rounded-md border border-[#3C8AFF] bg-[#E5F0FF] hover:bg-[#d8e8fe] px-4 py-1.5 text-[#0468FF] text-sm font-semibold transition"
                    >
                        {watchFile
                            ? t('cabinet.profile-image-selected')
                            : t('cabinet.change-profile-image')}
                    </label>
                    <input
                        id="profile-image-file-input"
                        type="file"
                        onChange={(e) => {
                            setValue('file', e.target.files?.[0]);
                        }}
                        className="hidden"
                        accept="image/*"
                    />

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="max-w-[380px] flex flex-col gap-y-2"
                    >
                        <InputUnderline
                            label={t('auth.name')}
                            type="text"
                            className="bg-transparent placeholder:font-normal"
                            {...register('name')}
                            error={errors.name?.message}
                        />
                        <InputUnderline
                            label={t('auth.surname')}
                            type="text"
                            className="bg-transparent placeholder:font-normal"
                            {...register('surname')}
                            error={errors.surname?.message}
                        />
                        <RenderIf condition={isAgency}>
                            <InputUnderline
                                label={t('auth.agency-name')}
                                type="text"
                                className="bg-transparent placeholder:font-normal"
                                {...register('agencyName')}
                                error={errors.agencyName?.message}
                            />
                            <TextAreaUnderline
                                label={t('auth.agency-description')}
                                className="bg-transparent placeholder:font-normal"
                                {...register('agencyDescription')}
                                error={errors.agencyDescription?.message}
                            />
                            <PhoneInput
                                label={t('auth.whatsapp-phone-number')}
                                defaultCountry="AZ"
                                international
                                placeholder="Enter a phone number"
                                value={watch('whatsappPhoneNumber')}
                                onChange={(phone) => setValue('whatsappPhoneNumber', phone)}
                                className="mb-6"
                            />
                            <InputUnderline
                                label={t('auth.telegram-username')}
                                type="text"
                                leftText="@"
                                className="bg-transparent placeholder:font-normal"
                                {...register('telegramUserName')}
                                error={errors.telegramUserName?.message}
                            />
                        </RenderIf>
                        {/* {openPasswordChange ? (
                            <>
                                <InputUnderline
                                    placeholder={t('cabinet.old-password')}
                                    type="password"
                                    className="bg-transparent placeholder:font-normal"
                                    {...register('oldPassword')}
                                    error={errors.oldPassword?.message}
                                />
                                <InputUnderline
                                    placeholder={t('cabinet.new-password')}
                                    type="password"
                                    className="bg-transparent placeholder:font-normal"
                                    {...register('password')}
                                    error={errors.password?.message}
                                />
                                <InputUnderline
                                    placeholder={t('cabinet.confirm-new-password')}
                                    type="password"
                                    className="bg-transparent placeholder:font-normal"
                                    {...register('confirmedPassword')}
                                    error={errors.confirmedPassword?.message}
                                />
                            </>
                        ) : (
                            <button
                                onClick={() => setOpenPasswordChange(true)}
                                type="button"
                                className="text-xs font-semibold text-brend hover:underline self-start"
                            >
                                {t('cabinet.change-password')}
                            </button>
                        )} */}
                        <ButtonPrimary
                            type="submit"
                            loading={isLoading}
                            icon
                            text={t('general.update')}
                            className="w-fit px-2.5 py-2 text-sm h-fit rounded-md mt-2"
                        />
                    </form>
                </div>
                <div className="md:col-span-3 py-5 px-3 lg:px-5 border border-dark-20 h-fit">
                    <PhoneNumberSection onUpdate={handleUpdateMutation} isLoading={isLoading} />
                    <EmailSection onUpdate={handleUpdateMutation} isLoading={isLoading} />
                </div>
            </div>
        </CabinetLayout>
    );
};

export default CabinetProfilePage;



