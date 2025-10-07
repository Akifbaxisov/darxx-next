import {
    ADVERT_OWNER_TYPE,
    ADVERT_TYPE,
    BUILDING_TYPE,
    DOCUMENT_STATUS,
    MAINTENANCE_STATUS,
    MORTGAGE_STATUS,
    PRICE_TYPE,
    PROPERTY_TYPE,
} from '@/types';

export type CreateAdvertFormValues = {
    advertOwnerType: ADVERT_OWNER_TYPE;
    advertType: ADVERT_TYPE;
    propertyType: PROPERTY_TYPE;
    maintenanceStatus: MAINTENANCE_STATUS;
    documentStatus: DOCUMENT_STATUS;
    mortgageStatus: MORTGAGE_STATUS;
    buildingType: BUILDING_TYPE;
    priceType: PRICE_TYPE;
    propertyArea: number;
    price: number;
    roomCount: number;
    buildingFloorCount: number;
    propertyFloor: number;
    description: string;
    countryId: string;
    cityId: string;
    districtId: string;
    metroId: string;
    targetId: string;
    name: string;
    surname: string;
    email: string;
    phoneNumber: string;
    propertyLandArea: number;
    longitude: number;
    latitude: number;
    images: {
        file: File | null;
        id: string;
        index: number;
        preview: string;
        rotate: number;
    }[];
    videos: {
        file: File | null;
        id: string;
        index: number;
        preview: string;
    }[];
};
