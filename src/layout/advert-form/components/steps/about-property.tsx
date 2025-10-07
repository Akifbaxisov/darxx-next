'use client';

import { UseFormReturn } from 'react-hook-form';
import InputUnderline from '@/components/common/input/underline';
import TextAreaUnderline from '@/components/common/textarea/underline';
import PhotoIcon from '@/assets/icons/photo.svg';
import { useTranslation } from 'react-i18next';
import { CreateAdvertFormValues } from '@/layout/advert-form/types';
import {
    buildingTypeOptions,
    documentStatusOptions,
    maintenanceOptions,
    mortgageStatusOptions,
    priceTypeOptions,
} from '@/layout/advert-form/constants';
import { InputRequired } from '@/components/common/input-required';
import { SelectUnderline } from '@/components/common/custom-select/default';
import Upload  from '@/components/common/upload';
import { RenderIf } from '@/components/common/render-if';
import {
    ADVERT_TYPE,
    BUILDING_TYPE,
    DOCUMENT_STATUS,
    MAINTENANCE_STATUS,
    MORTGAGE_STATUS,
    PRICE_TYPE,
    PROPERTY_TYPE,
} from '@/types';

type Props = {
    form: UseFormReturn<CreateAdvertFormValues>;
};

const AboutPropertyStep = ({ form }: Props) => {
    const { t } = useTranslation();
    const {
        watch,
        setValue,
        register,
        clearErrors,
        formState: { errors },
    } = form;

    const propertyType = watch('propertyType');
    const advertType = watch('advertType');
    const images = watch('images');

    const showMaintenance = [
        PROPERTY_TYPE.NEW_BUILDING,
        PROPERTY_TYPE.OLD_BUILDING,
        PROPERTY_TYPE.OFFICE,
        PROPERTY_TYPE.YARD_HOUSE,
        PROPERTY_TYPE.COMMERCIAL,
    ].includes(propertyType);

    const showRoomCount = [
        PROPERTY_TYPE.NEW_BUILDING,
        PROPERTY_TYPE.OLD_BUILDING,
        PROPERTY_TYPE.YARD_HOUSE,
        PROPERTY_TYPE.COMMERCIAL,
    ].includes(propertyType);

    const showFloorInfo = [
        PROPERTY_TYPE.NEW_BUILDING,
        PROPERTY_TYPE.OLD_BUILDING,
        PROPERTY_TYPE.COMMERCIAL,
    ].includes(propertyType);

    const showPropertyLandArea = propertyType === PROPERTY_TYPE.YARD_HOUSE;
    const showBuildingType = propertyType === PROPERTY_TYPE.COMMERCIAL;
    const showDocumentStatus = advertType === ADVERT_TYPE.SALE;
    const showMortgageStatus = advertType === ADVERT_TYPE.SALE;
    const showPriceType = advertType === ADVERT_TYPE.RENT;

    return (
        <div className="px-4 md:px-6 lg:px-8 border-b-2 border-txt-40 duration-200">
            <div className="py-3 md:py-5 lg:py-7 flex justify-between items-center cursor-pointer">
                <h2 className="lg:text-3xl font-bold text-txt">{t('advert.about-property')}</h2>
            </div>

            <div className="pb-4 md:pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8">
                    
                    {/* Maintenance */}
                    <RenderIf condition={showMaintenance}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.maintenance-status')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <SelectUnderline
                                    options={maintenanceOptions}
                                    onChange={(v) => setValue('maintenanceStatus', v as MAINTENANCE_STATUS)}
                                    value={watch('maintenanceStatus')}
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Building Type */}
                    <RenderIf condition={showBuildingType}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.building-type')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <SelectUnderline
                                    options={buildingTypeOptions}
                                    onChange={(v) => setValue('buildingType', v as BUILDING_TYPE)}
                                    value={watch('buildingType')}
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Document Status */}
                    <RenderIf condition={showDocumentStatus}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.document-status')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <SelectUnderline
                                    options={documentStatusOptions}
                                    onChange={(v) => setValue('documentStatus', v as DOCUMENT_STATUS)}
                                    value={watch('documentStatus')}
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Mortgage Status */}
                    <RenderIf condition={showMortgageStatus}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.mortgage-status')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <SelectUnderline
                                    options={mortgageStatusOptions}
                                    onChange={(v) => setValue('mortgageStatus', v as MORTGAGE_STATUS)}
                                    value={watch('mortgageStatus')}
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Property Area */}
                    <div className="pt-2 max-w-sm">
                        <h5 className="md:text-lg text-base text-txt font-medium whitespace-nowrap">
                            {t('advert.property-area')} <InputRequired />
                        </h5>
                        <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                            <InputUnderline
                                type="number"
                                {...register('propertyArea')}
                                error={errors.propertyArea?.message as string}
                                step="0.01"
                                rightText={propertyType === PROPERTY_TYPE.LAND ? 'sot' : <span>m<sup>2</sup></span>}
                            />
                        </div>
                    </div>

                    {/* Room Count */}
                    <RenderIf condition={showRoomCount}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.room-count')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <InputUnderline
                                    type="number"
                                    {...register('roomCount')}
                                    error={errors.roomCount?.message as string}
                                    placeholder="1"
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Land Area */}
                    <RenderIf condition={showPropertyLandArea}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.property-land-area')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <InputUnderline
                                    type="number"
                                    {...register('propertyLandArea')}
                                    error={errors.propertyLandArea?.message as string}
                                    step="0.01"
                                    rightText="sot"
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Floor Info */}
                    <RenderIf condition={showFloorInfo}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.building-floor-count')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <InputUnderline
                                    type="number"
                                    {...register('buildingFloorCount')}
                                    error={errors.buildingFloorCount?.message as string}
                                />
                            </div>
                        </div>

                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.property-floor')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <InputUnderline
                                    type="number"
                                    {...register('propertyFloor')}
                                    error={errors.propertyFloor?.message as string}
                                    placeholder="1"
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Price Type */}
                    <RenderIf condition={showPriceType}>
                        <div className="pt-2 max-w-sm">
                            <h5 className="md:text-lg text-base text-txt font-medium">
                                {t('advert.price-type')} <InputRequired />
                            </h5>
                            <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                                <SelectUnderline
                                    options={priceTypeOptions}
                                    onChange={(v) => setValue('priceType', v as PRICE_TYPE)}
                                    value={watch('priceType')}
                                />
                            </div>
                        </div>
                    </RenderIf>

                    {/* Price */}
                    <div className="pt-2">
                        <h5 className="md:text-lg text-base text-txt font-medium">
                            {t('advert.price')} <InputRequired />
                        </h5>
                        <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                            <InputUnderline
                                type="number"
                                {...register('price')}
                                error={errors.price?.message as string}
                                step="0.01"
                                rightText="AZN"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="sm:col-span-2 md:col-span-3 lg:col-span-4 pt-2">
                        <h5 className="md:text-lg text-base text-txt font-medium">
                            {t('advert.description')}
                        </h5>
                        <div className="mb-5 md:mb-8 mt-2 md:mt-4">
                            <TextAreaUnderline
                                {...register('description')}
                                error={errors.description?.message as string}
                                placeholder={t('advert.enter-description')}
                                className="min-h-[120px] border resize-y w-full"
                            />
                        </div>
                    </div>

                    {/* Images */}
                    <div className="sm:col-span-2 md:col-span-3 lg:col-span-4">
                        <h5 className="md:text-lg text-base text-txt font-medium">
                            Şəkil <InputRequired />
                        </h5>
                        <div className="flex items-center gap-x-10 my-3 md:my-5 py-2 md:py-3 px-4 md:px-8 bg-brend-05 rounded">
                            <PhotoIcon />
                            <div className="flex flex-col gap-y-1.5 md:gap-y-2">
                                <p>{t('advert.photo-rules-1')}</p>
                                <p>{t('advert.photo-rules-2')}</p>
                                <p>{t('advert.photo-rules-3')}</p>
                            </div>
                        </div>
                        <Upload
                            limit={18}
                            minSize={5}
                            type="photo"
                            onChange={(values) => {
                                setValue('images', values);
                                if (values.length > 4) clearErrors('images');
                            }}
                            defaultFiles={images}
                            error={errors.images?.message as string}
                        />
                    </div>

                    {/* Videos */}
                    <div className="sm:col-span-2 md:col-span-3 lg:col-span-4">
                        <h5 className="md:text-lg text-base text-txt font-medium">Video</h5>
                        <div className="flex items-center gap-x-10 my-3 md:my-5 py-2 md:py-4 px-4 md:px-8 bg-brend-05 rounded">
                            <PhotoIcon />
                            <div className="flex flex-col gap-y-1.5 md:gap-y-2">
                                <p>{t('advert.video-rules-1')}</p>
                                <p>{t('advert.video-rules-2')}</p>
                            </div>
                        </div>
                        <Upload
                            limit={5}
                            type="video"
                            onChange={(values) => setValue('videos', values)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPropertyStep;
