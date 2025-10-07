'use client';

import Hashtag from '@/components/common/hashtag';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks/use-language';
import { useGetApiV1ClientResidentialComplexesByIdQuery } from '@/service/api/allApis';
import { LoadingOverlay } from '@/components/common/loading-overlay';
import { useRouter } from 'next/navigation';
import Icon from '@/components/common/icon';
import { forceHttps, formatPrice } from '@/lib/utils';
import { GoogleMap } from '@/components/common/map';
import { CiClock2 } from 'react-icons/ci';
import { IoLocationSharp } from 'react-icons/io5';
import { RenderIf } from '@/components/common/render-if';
import { FaWhatsapp, FaTelegramPlane, FaPhoneAlt } from 'react-icons/fa';
import SEO from '@/components/common/seo';

interface PageProps {
    params: { id: string };
}

const ResidentialComplexPage = ({ params }: PageProps) => {
    const { id } = params;
    const { t } = useTranslation();
    const { selectedLanguageId } = useLanguage();
    const router = useRouter();

    const { data, isLoading, isError } = useGetApiV1ClientResidentialComplexesByIdQuery({
        id,
    });

    const languageMap: Record<string, string> = {
        '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
        '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
        '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
    };

    const lang =
        selectedLanguageId && languageMap[selectedLanguageId]
            ? languageMap[selectedLanguageId]
            : 'en';

    if (isLoading) {
        return <LoadingOverlay fullScreen />;
    }

    if (isError || !data) {
        router.push('/residential-complexes');
        return null;
    }

    const {
        adress,
        logoImage,
        phoneNumber,
        telegramAdress,
        whatsappPhoneNumber,
        workTime,
        title,
        description,
        residentialComplexSpecificationGetDtos: specifications,
        suggestions,
        mainImage,
        latitude,
        longitude,
    } = data;

    return (
        <>
            <SEO
                title={`${title} | Darxx.az`}
                description={description ?? t('general.residential-complexes-description')}
                url={`https://darxx.az/residential-complexes/${id}`}
                image={mainImage ? forceHttps(mainImage) : ' https://darxx.az/logo.png'}
                lang={lang}
            />
            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="z-[1] relative w-full md:w-[925px] lg:w-[1240px] md:mx-auto pb-8">
                <div className="lg:pb-40 relative -mt-6 md:mt-0 flex flex-col md:flex-row items-center justify-between w-full md:min-h-[500px]">
                    <div className="order-2 md:order-1 md:w-[505px] lg:w-[556px] z-[2] px-5 mt-4 md:mt-0 md:px-0">
                        <Hashtag label="YAŞAYIŞKOMPLEKSLƏRİ" />
                        <h1 className="my-3 text-txt text-2xl md:text-[32px] font-bold">{title}</h1>
                        <div
                            className="min-h-[280px] mt-4 p-4 w-full bg-white text-txt-60 text-base font-semibold leading-6 rounded-2xl"
                            style={{
                                boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)',
                            }}
                        >
                            {description}
                        </div>
                    </div>
                    <img
                        src={forceHttps(mainImage)}
                        alt="Resident Complex"
                        width={660}
                        height={480}
                        loading="eager"
                        className="w-full h-[240px] md:order-2 md:w-[505px] md:h-[300px] lg:w-[660px] lg:h-[480px] md:absolute right-0 top-0 md:rounded-2xl object-cover"
                    />
                </div>

                <div className="px-5 lg:px-0 mt-8 lg:mt-0 grid grid-cols-2 lg:grid-cols-3 gap-5">
                    {specifications?.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-x-3 md:gap-x-6 p-2 md:p-4 rounded-2xl bg-white"
                            style={{
                                boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)',
                            }}
                        >
                            <Icon color="#b1924c" name={item.icon ?? ''} className="w-8 h-8" />
                            <div>
                                <p className="mb-1 md:mb-2 text-txt-60 font-semibold text-sm md:text-base leading-6">
                                    {item.labels?.find((label) => label.languageId === selectedLanguageId)?.title}
                                </p>
                                <span className="text-brend text-lg md:text-xl font-semibold">{item.value}</span>
                            </div>
                        </div>
                    ))}
                </div>



                <div className="mt-10 md:mt-20">
                    <h2 className="mb-8 text-brend text-center  text-[20px] md:text-[32px] md:leading-[44px] font-bold tracking-[3.84px]">
                        {t('general.offers')}
                    </h2>
                    {/* <Filters
                        options={FILTERS}
                        selectedOption={selectedFilterOption}
                        onOptionChange={(option: IOption) => setSelectedFilterOption(option)}
                    /> */}
                    <div className="px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 lg:gap-5">
                        {suggestions?.map(
                            (
                                {
                                    area,
                                    balconyCount,
                                    imageUrl,
                                    price,
                                    roomCount,
                                    sanitaryFacilityCount,
                                },
                                i,
                            ) => (
                                <div key={i} className="p-2.5 md:p-3 lg:p-4 border border-dark">
                                    <div className="text-xs md:text-xl lg:text-2xl flex items-center justify-between">
                                        <h4 className="font-bold">
                                            {t('advert.room-with-count', {
                                                count: Number(roomCount),
                                            })}
                                        </h4>
                                        <span>{formatPrice(price)} AZN</span>
                                    </div>
                                    <img
                                        alt="Advert"
                                        src={forceHttps(imageUrl)}
                                        width={100}
                                        height={100}
                                        loading="lazy"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = '/not-found.png';
                                        }}
                                        className="w-full aspect-[6/5] my-2 md:my-4 object-contain"
                                    />
                                    <div className="flex justify-between">
                                        <div className="flex flex-col items-center">
                                            <p className="text-txt-80 md:text-base text-xs">
                                                {t('general.area')}
                                            </p>
                                            <span className="text-brend lg:text-lg md:text-base text-xs font-bold mt-1 lg:mt-2">
                                                {area}m<sup>2</sup>
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p className="text-txt-80 md:text-base text-xs">
                                                {t('general.wc')}
                                            </p>
                                            <span className="text-brend lg:text-lg md:text-base text-xs font-bold mt-1 lg:mt-2">
                                                {sanitaryFacilityCount}
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p className="text-txt-80 md:text-base text-xs">
                                                {t('general.balcony')}
                                            </p>
                                            <span className="text-brend lg:text-lg md:text-base text-xs font-bold mt-1 lg:mt-2">
                                                {balconyCount}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <div className="px-5 mt-10 md:mt-20">
                    <h2 className="mb-8 text-brend text-center  text-[20px] md:text-[32px] md:leading-[44px] font-bold tracking-[3.84px]">
                        {t('general.location-contact')}
                    </h2>
                    <div className="relative max-w-[390px] md:max-w-[1048px] mx-auto">
                        <div className="w-[204px] h-[192px] md:w-[505px] lg:w-[660px] md:h-[480px] rounded-[8px] overflow-hidden">
                            <GoogleMap
                                disableReposition
                                position={{
                                    lat: +latitude!,
                                    lng: +longitude!,
                                }}
                                width="100%"
                                height="100%"
                            />
                        </div>
                        <div
                            className="w-[230px] min-h-[140px] md:w-[480px] lg:w-[520px] md:min-h-[335px] absolute left-[40%] top-[50%] -translate-y-[50%] bg-white rounded-2xl p-4 md:p-5"
                            style={{
                                boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)',
                            }}
                        >
                            <div className="grid grid-cols-[140px,1fr] md:grid-cols-[320px,1fr] gap-x-2 md:gap-x-4 tracking-[0.64px]">
                                <h3 className="text-txt text-[16px] md:text-[28px] lg:text-[32px] font-medium">
                                    {title}
                                </h3>
                                <img
                                    alt="Residential Logo"
                                    src={forceHttps(logoImage)}
                                    height={78}
                                    width={100}
                                    loading="lazy"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = '/not-found.png';
                                    }}
                                    className="w-full h-full max-h-[78px] object-contain"
                                />
                            </div>
                            <div className="my-1.5 md:my-3 grid text-[10px] md:text-base grid-cols-[15px,1fr] md:grid-cols-[36px,1fr] gap-x-1.5 md:gap-x-4 items-center">
                                <CiClock2 className="w-full h-[15px] md:h-[36px] fill-brend" />
                                <p className="text-txt-80 font-bold">{workTime}</p>
                            </div>
                            <div className="my-1.5 md:my-3 grid text-[10px] md:text-base grid-cols-[15px,1fr] md:grid-cols-[36px,1fr] gap-x-1.5 md:gap-x-4 items-center">
                                <IoLocationSharp className="w-full h-[15px] md:h-[36px] fill-brend" />
                                <p className="text-txt-80 font-bold">{adress}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-x-3">
                                <RenderIf condition={!!phoneNumber}>
                                    <div className="my-1.5 md:my-3 grid text-[10px] md:text-base grid-cols-[15px,1fr] md:grid-cols-[36px,1fr] gap-x-1.5 md:gap-x-4 items-center">
                                        <FaPhoneAlt className="w-full h-[12px] md:h-[30px] fill-brend" />
                                        <p className="text-txt-80 font-bold">{phoneNumber}</p>
                                    </div>
                                </RenderIf>
                                <RenderIf condition={!!whatsappPhoneNumber}>
                                    <div className="my-1.5 md:my-3 grid text-[10px] md:text-base grid-cols-[15px,1fr] md:grid-cols-[36px,1fr] gap-x-1.5 md:gap-x-4 items-center">
                                        <FaWhatsapp className="w-full h-[12px] md:h-[30px] fill-brend" />
                                        <p className="text-txt-80 font-bold">
                                            {whatsappPhoneNumber}
                                        </p>
                                    </div>
                                </RenderIf>
                                <RenderIf condition={!!telegramAdress}>
                                    <div className="my-1.5 md:my-3 text-[10px] md:text-base grid grid-cols-[15px,1fr] md:grid-cols-[36px,1fr] gap-x-1.5 md:gap-x-4 items-center">
                                        <FaTelegramPlane className="w-full h-[12px] md:h-[30px] fill-brend" />
                                        <p className="text-txt-80 font-bold">{telegramAdress}</p>
                                    </div>
                                </RenderIf>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ResidentialComplexPage;


