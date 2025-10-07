import { DarxApplicationDtOsAdsDtOsAdsGetDto } from 'service/api/allApis';
import AdvertAboutLabelSection from './labelSection';
import AdvertAboutDescriptionSection from './descriptionSection';
import AdvertAboutAddressSection from './addressSection';
import AdvertAboutUpgradeSection from './upgradeSection';
import AdvertAboutPriceSection from './priceSection';
import AdvertAboutOwnerSection from './ownerSection';
import AdvertAboutShareSection from './shareSection';

type Props = {
    advert: DarxApplicationDtOsAdsDtOsAdsGetDto;
    addressData: {
        country: string;
        city: string;
        district?: string | null;
        metro?: string | null;
        target?: string | null;
        latitude?: string | null;
        longitude?: string | null;
    };
};

const AdvertAbout = ({ advert, addressData }: Props) => {
    return (
        <div className="w-full flex flex-col md:flex-row justify-between pb-10 md:pb-20 mt-9">
            <div className="w-full md:w-[520px] lg:w-[800px]">
                <AdvertAboutLabelSection advert={advert} />
                <AdvertAboutDescriptionSection
                    data={{
                        description: advert.description,
                        watchCount: advert.watchCount,
                        dateOrder: advert.dateForOrder,
                    }}
                />
                <AdvertAboutAddressSection addressData={addressData} />
            </div>
            <div className="w-full md:w-[380px] lg:w-[400px] ">
                <div className="sticky top-32">
                    <AdvertAboutUpgradeSection advert={advert} />
                    <AdvertAboutPriceSection advert={advert} />
                    <AdvertAboutOwnerSection advert={advert} />
                    <AdvertAboutShareSection />
                </div>
            </div>
        </div>
    );
};

export default AdvertAbout;
