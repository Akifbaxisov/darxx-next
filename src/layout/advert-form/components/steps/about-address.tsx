'use client';

import { SelectUnderline } from '@/components/common/custom-select/default';
import { InputRequired } from '@/components/common/input-required';
import { GoogleMap } from '@/components/common/map';
import { RenderIf } from '@/components/common/render-if';
import { useLanguage } from '@/hooks/use-language';
import { CreateAdvertFormValues } from '@/layout/advert-form/types';
import React, { useMemo, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
    useGetApiV1ClientCitiesQuery,
    useGetApiV1ClientCountriesQuery,
    useGetApiV1ClientDistrictsQuery,
    useGetApiV1ClientMetrosQuery,
    useGetApiV1ClientTargetsQuery,
} from '@/service/api/allApis';

type Props = {
    form: UseFormReturn<CreateAdvertFormValues>;
};

const AboutAddressStep = ({ form }: Props) => {
    const { t } = useTranslation();
    const { selectedLanguageId } = useLanguage();
    const {
        watch,
        formState: { errors },
        setValue,
        clearErrors,
    } = form;

    const [selectedCityName, setSelectedCityName] = useState<string | null>(null);

    const countryId = watch('countryId');
    const cityId = watch('cityId');

    // API queries
    const { data: countryData, isLoading: isCountriesLoading } = useGetApiV1ClientCountriesQuery({ isPaginated: false });
    const { data: cityData, isLoading: isCitiesLoading } = useGetApiV1ClientCitiesQuery({ isPaginated: false, countryId }, { skip: !countryId });
    const { data: districtData, isLoading: isDistrictLoading } = useGetApiV1ClientDistrictsQuery({ isPaginated: false, cityId }, { skip: !cityId });
    const { data: metroData, isLoading: isMetroLoading } = useGetApiV1ClientMetrosQuery({ isPaginated: false, cityId }, { skip: !cityId });
    const { data: targetData, isLoading: isTargetLoading } = useGetApiV1ClientTargetsQuery({ isPaginated: false, cityId }, { skip: !cityId });

    // Options
    const countryOptions = useMemo(() => {
        if (!countryData?.items) return [];
        return countryData.items
            .map((item) => {
                const label = item.countryDictionaryGetAllDtos?.find(d => d.languageId === selectedLanguageId)?.name || item.name!;
                return { value: item.id!, label };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, [countryData, selectedLanguageId]);

    const cityOptions = useMemo(() => {
        if (!cityData?.items) return [];
        return cityData.items
            .map((item) => {
                const label = item.cityDictionaryGetAllDtos?.find(d => d.languageId === selectedLanguageId)?.name || item.name!;
                return { value: item.id!, label };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, [cityData, selectedLanguageId]);

    const districtOptions = useMemo(() => {
        if (!districtData?.items) return [];
        return districtData.items
            .map((item) => {
                const label = item.districtDictionaryGetAllDtos?.find(d => d.languageId === selectedLanguageId)?.name || item.name!;
                return { value: item.id!, label };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, [districtData, selectedLanguageId]);

    const metroOptions = useMemo(() => {
        if (!metroData?.items) return [];
        return metroData.items
            .map((item) => {
                const label = item.metroDictionaryGetAllDtos?.find(d => d.languageId === selectedLanguageId)?.name || item.name!;
                return { value: item.id!, label };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, [metroData, selectedLanguageId]);

    const targetOptions = useMemo(() => {
        if (!targetData?.items) return [];
        return targetData.items
            .map((item) => {
                const label = item.targetDictionaryGetAllDtos?.find(d => d.languageId === selectedLanguageId)?.name || item.name!;
                return { value: item.id!, label };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, [targetData, selectedLanguageId]);

    return (
        <div className="px-4 md:px-6 lg:px-8 border-b-0 border-txt-40 duration-200">
            <div className="py-3 md:py-5 lg:py-7 flex justify-between items-center cursor-pointer">
                <h2 className="lg:text-3xl font-bold text-txt">{t('advert.about-address')}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                {/* Country select */}
                <div>
                    <h5 className="md:text-lg text-base text-txt font-medium">
                        {t('general.country')} <InputRequired />
                    </h5>
                    <div className="mb-5 md:mb-8 mt-3 md:mt-6 flex gap-3 flex-col sm:flex-row">
                        <SelectUnderline
                            searchable
                            options={countryOptions}
                            loading={isCountriesLoading}
                            onChange={(value) => {
                                setValue('countryId', value as string);
                                setValue('cityId', '');
                                setValue('districtId', '');
                                setValue('metroId', '');
                                clearErrors('countryId');
                            }}
                            value={watch('countryId')}
                            error={errors.countryId?.message as string}
                        />
                    </div>
                </div>
                {/* City, District, Metro, Target */}
                <RenderIf condition={!!countryId}>
                    <div>
                        <h5 className="md:text-lg text-base text-txt font-medium">
                            {t('general.city')} <InputRequired />
                        </h5>
                        <div className="mb-5 md:mb-8 mt-3 md:mt-6 flex gap-3 flex-col sm:flex-row">
                            <SelectUnderline
                                searchable
                                options={cityOptions}
                                loading={isCitiesLoading}
                                onChange={(value) => {
                                    setSelectedCityName(cityOptions.find(i => i.value === value)?.label ?? null);
                                    setValue('cityId', value as string);
                                    setValue('districtId', '');
                                    setValue('metroId', '');
                                    clearErrors('cityId');
                                }}
                                value={watch('cityId')}
                                error={errors.cityId?.message as string}
                            />
                        </div>
                    </div>
                </RenderIf>
                <RenderIf condition={!!cityId && !!districtOptions.length}>
                    <div>
                        <h5 className="md:text-lg text-base text-txt font-medium">{t('general.district')}</h5>
                        <div className="mb-5 md:mb-8 mt-3 md:mt-6 flex gap-3 flex-col sm:flex-row">
                            <SelectUnderline
                                searchable
                                clearable
                                options={districtOptions}
                                loading={isDistrictLoading}
                                onChange={(value) => setValue('districtId', value as string)}
                                value={watch('districtId')}
                            />
                        </div>
                    </div>
                </RenderIf>
                <RenderIf condition={!!cityId && !!metroOptions.length}>
                    <div>
                        <h5 className="md:text-lg text-base text-txt font-medium">{t('general.metro')}</h5>
                        <div className="mb-5 md:mb-8 mt-3 md:mt-6 flex gap-3 flex-col sm:flex-row">
                            <SelectUnderline
                                searchable
                                clearable
                                options={metroOptions}
                                loading={isMetroLoading}
                                onChange={(value) => setValue('metroId', value as string)}
                                value={watch('metroId')}
                            />
                        </div>
                    </div>
                </RenderIf>
                <RenderIf condition={!!cityId && !!targetOptions.length}>
                    <div>
                        <h5 className="md:text-lg text-base text-txt font-medium">{t('general.target')}</h5>
                        <div className="mb-5 md:mb-8 mt-3 md:mt-6 flex gap-3 flex-col sm:flex-row">
                            <SelectUnderline
                                searchable
                                clearable
                                options={targetOptions}
                                loading={isTargetLoading}
                                onChange={(value) => setValue('targetId', value as string)}
                                value={watch('targetId')}
                            />
                        </div>
                    </div>
                </RenderIf>
            </div>
            {/* Map */}
            <div className="pb-8">
                <h4 className="text-muted-foreground text-lg mb-4">{t('general.mark-address-on-map')}</h4>
                <GoogleMap
                    city={selectedCityName}
                    onMarkerPositionChange={({ lat, lng }) => {
                        setValue('latitude', lat);
                        setValue('longitude', lng);
                    }}
                />
            </div>
        </div>
    );
};

export default AboutAddressStep;
