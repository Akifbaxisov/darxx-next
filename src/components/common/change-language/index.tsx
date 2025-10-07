'use client';
import { useLanguage } from '@/hooks/use-language';

import { onLanguageChange } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetApiV1ClientLanguagesQuery } from '@/service/api/allApis';

type Props = {
    color?: string;
};

const ChangeLanguage = ({ color = 'white' }: Props) => {
    const { '1': i18n } = useTranslation();
    const { onLanguageIdChange } = useLanguage();
    const { data } = useGetApiV1ClientLanguagesQuery();
    const languages = data?.data || [];
    const options = languages.map((language) => ({
        value: language.code ?? '',
        label: language.name ?? '',
    }));

    useEffect(() => {
        const option = languages?.find((language) => language.code === i18n.language);

        if (option) onLanguageIdChange(option?.id ?? null, option?.code ?? '');
    }, [i18n.language, languages]);

    return (
        <div className="flex gap-3">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => {
                        onLanguageChange(option.value);
                    }}
                    className={cn(
                        'px-2 py-0.5 rounded-sm border duration-100 font-medium',
                        `border-${color}`,
                        i18n.language === option.value && 'bg-white text-primary',
                    )}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default ChangeLanguage;
