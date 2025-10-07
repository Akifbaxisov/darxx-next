'use client';

import { SelectUnderline } from '@/components/common/custom-select/default';
import { InputRequired } from '@/components/common/input-required';
import { PickOne } from '@/components/common/pickOne';

import { ownerOptions, propertyTypeOptions, advertTypeOptions } from '@/layout/advert-form/constants';
import { CreateAdvertFormValues } from '@/layout/advert-form/types';

import { UseFormReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/features/userSlice';
import { ADVERT_OWNER_TYPE, ADVERT_TYPE, PROPERTY_TYPE, UserType } from '@/types';

type Props = {
    form: UseFormReturn<CreateAdvertFormValues>;
};

const AboutAdvertStep = ({ form }: Props) => {
    const { user } = useSelector(selectUser);
    const { t } = useTranslation();
    const { watch, setValue } = form;
    const isAgency = user?.userType === UserType.AGENCY;

    return (
        <div className="px-4 md:px-6 lg:px-8 border-b-2 border-txt-40 duration-200">
            <div className="py-3 md:py-5 lg:py-7 flex justify-between items-center cursor-pointer">
                <h2 className="lg:text-3xl font-bold text-txt">{t('advert.about-advert')}</h2>
            </div>
            <div className="pb-2 md:pb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
                    {/* Owner Type */}
                    <PickOne
                        selectedOption={watch('advertOwnerType')}
                        onChange={(value) => setValue('advertOwnerType', value as ADVERT_OWNER_TYPE)}
                        options={ownerOptions.filter((option) =>
                            isAgency
                                ? option.value === ADVERT_OWNER_TYPE.AGENCY
                                : option.value !== ADVERT_OWNER_TYPE.AGENCY,
                        )}
                        label={t('advert.whom')}
                        variant="primary"
                    />

                    {/* Advert Type */}
                    <PickOne
                        selectedOption={watch('advertType')}
                        onChange={(value) => setValue('advertType', value as ADVERT_TYPE)}
                        options={advertTypeOptions}
                        label={t('advert.purpose')}
                        variant="primary"
                    />

                    {/* Property Type */}
                    <div className="pt-2 max-w-sm">
                        <h5 className="md:text-lg text-base text-txt font-medium">
                            {t('advert.property-type')} <InputRequired />
                        </h5>
                        <div className="mb-5 md:mb-8 mt-2 md:mt-4 flex gap-3 flex-col sm:flex-row">
                            <SelectUnderline
                                options={propertyTypeOptions}
                                onChange={(value) => setValue('propertyType', value as PROPERTY_TYPE)}
                                value={watch('propertyType')}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutAdvertStep;
