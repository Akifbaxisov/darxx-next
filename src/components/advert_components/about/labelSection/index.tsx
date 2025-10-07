'use client';

import { useMemo } from 'react';
import { HandCoins } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AdvertAboutLabelItem from '../labelItem';
import { DarxApplicationDtOsAdsDtOsAdsGetDto } from '@/service/api/allApis';
import {
    getShowDocumentStatus,
    getShowFloorInfo,
    getShowMaintenance,
    getShowMortgageStatus,
    getShowPropertyLandArea,
    getShowRoomCount,
} from '@/lib/utils';
import {
    ADVERT_TYPE,
    DOCUMENT_STATUS,
    MAINTENANCE_STATUS,
    MORTGAGE_STATUS,
    PROPERTY_TYPE,
} from '@/types';

// SVG importlarını Next.js üçün
import DocumentIcon from 'assets/icons/document.svg';
import FloorIcon from 'assets/icons/floor.svg';
import NewBuildingIcon from 'assets/icons/new-building.svg';
import RepairIcon from 'assets/icons/repair.svg';
import RoomIcon from 'assets/icons/room-2.svg';
import VolumeIcon from 'assets/icons/volume.svg';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
};

const getOptions = (t: any) => ({
    maintenanceStatus: {
        value: '',
        label: t('advert.maintenance'),
        icon: <RepairIcon className="w-6 h-6 md:w-fit md:h-fit" />,
    },
    roomCount: {
        value: '',
        label: t('advert.room-count'),
        icon: <RoomIcon className="w-6 h-6 md:w-fit md:h-fit" />,
    },
    propertyFloor: {
        value: '',
        label: t('advert.property-floor'),
        icon: <FloorIcon className="w-6 h-6 md:w-[35px] md:h-8 fill-brend" />,
    },
    documentStatus: {
        value: '',
        label: t('advert.document-status'),
        icon: <DocumentIcon className="w-6 h-6 md:w-fit md:h-fit" />,
    },
    mortgageStatus: {
        value: '',
        label: t('advert.mortgage-status'),
        icon: <HandCoins className="w-6 h-6 md:w-9 md:h-9 text-brend" />,
    },
    propertyArea: {
        value: '',
        label: t('advert.property-area'),
        icon: <VolumeIcon className="w-6 h-6 md:w-[35px] md:h-8 fill-brend" />,
    },
    propertyType: {
        value: '',
        label: t('advert.property-type'),
        icon: <NewBuildingIcon className="w-6 h-6 md:w-fit md:h-fit" />,
    },
    propertyLandArea: {
        value: '',
        label: t('advert.property-land-area'),
        icon: <VolumeIcon className="w-6 h-6 md:w-[35px] md:h-8 fill-brend" />,
    },
});

const AdvertAboutLabelSection = ({ advert }: Props) => {
    const { t } = useTranslation();

    const aboutLabels = useMemo(() => {
        const options = getOptions(t);
        if (!advert) return Object.values(options);

        options.maintenanceStatus.value =
            advert.maintenanceStatus === MAINTENANCE_STATUS.FULL
                ? t('advert.full-repair')
                : advert.maintenanceStatus === MAINTENANCE_STATUS.AVERAGE
                ? t('advert.average-repair')
                : t('advert.without-repair');
        options.roomCount.value = String(advert.roomCount);
        options.propertyFloor.value = `${advert.propertyFloor}/${advert.buildingFloorCount}`;
        options.documentStatus.value =
            advert.documentStatus === DOCUMENT_STATUS.YES
                ? t('advert.with-document')
                : t('advert.without-document');
        options.mortgageStatus.value =
            advert.mortgageStatus === MORTGAGE_STATUS.YES
                ? t('advert.with-mortgage')
                : t('advert.without-mortgage');
        options.propertyArea.value =
            String(advert.propertyArea) +
            ' ' +
            (advert.propertyType === PROPERTY_TYPE.LAND ? t('advert.acres') : 'm²');

        options.propertyType.value =
            advert.propertyType === PROPERTY_TYPE.NEW_BUILDING
                ? t('advert.new-building')
                : advert.propertyType === PROPERTY_TYPE.OLD_BUILDING
                ? t('advert.old-building')
                : advert.propertyType === PROPERTY_TYPE.YARD_HOUSE
                ? t('advert.yard-house')
                : advert.propertyType === PROPERTY_TYPE.OFFICE
                ? t('advert.office')
                : advert.propertyType === PROPERTY_TYPE.GARAGE
                ? t('advert.garage')
                : advert.propertyType === PROPERTY_TYPE.LAND
                ? t('advert.land')
                : t('advert.commercial');

        options.propertyLandArea.value = String(advert.propertyLandArea) + ' ' + t('advert.acres');

        const aboutLabels = [options.propertyType, options.propertyArea];
        if (getShowDocumentStatus(advert.advertType! as ADVERT_TYPE)) {
            aboutLabels.push(options.documentStatus);
        }
        if (getShowMortgageStatus(advert.advertType! as ADVERT_TYPE)) {
            aboutLabels.push(options.mortgageStatus);
        }
        if (getShowRoomCount(advert.propertyType! as PROPERTY_TYPE, advert.roomCount ?? 0)) {
            aboutLabels.push(options.roomCount);
        }
        if (getShowFloorInfo(advert.propertyType! as PROPERTY_TYPE)) {
            aboutLabels.push(options.propertyFloor);
        }
        if (getShowMaintenance(advert.propertyType! as PROPERTY_TYPE)) {
            aboutLabels.push(options.maintenanceStatus);
        }
        if (getShowPropertyLandArea(advert.propertyType! as PROPERTY_TYPE)) {
            aboutLabels.push(options.propertyLandArea);
        }
        return aboutLabels;
    }, [advert, t]);

    return (
        <div className="print:py-3 print:px-3 px-2 py-[20px] md:px-[40px] lg:px-[40px] bg-white rounded-2xl grid grid-cols-2 lg:grid-cols-3 justify-center gap-x-3 md:gap-x-4 gap-y-4 shadow-box print:shadow-none print:border print:border-primary">
            {aboutLabels.map((item) => (
                <AdvertAboutLabelItem key={item.value} {...item} />
            ))}
        </div>
    );
};

export default AdvertAboutLabelSection;
