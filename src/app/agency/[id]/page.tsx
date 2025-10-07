'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import Hashtag from '@/components/common/hashtag';
import { LoadingOverlay } from '@/components/common/loading-overlay';
import { RenderIf } from '@/components/common/render-if';
import { paths } from '@/lib/constants/paths';
import { forceHttps, formatPhoneNumber } from '@/lib/utils';
import { useGetApiV1ClientAgenciesByIdQuery } from '@/service/api/allApis';
import AgencyAdvertList from '@/components/agency-components/advert-list';
import { useLanguage } from '@/hooks/use-language';
import SEO from '@/components/common/seo';

import { ReactComponent as ClockIcon } from 'assets/icons/clock.svg';
import { ReactComponent as ContactIcon } from 'assets/icons/contact.svg';
import { ReactComponent as PhoneIcon } from 'assets/icons/phone.svg';
import { ReactComponent as TelegramIcon } from 'assets/icons/telegram.svg';
import { ReactComponent as WhatsappIcon } from 'assets/icons/whatsapp.svg';

type Props = {
    params: { id: string };
};

const AgencyPage = ({ params }: Props) => {
    const { id } = params;
    const { t } = useTranslation();
    const router = useRouter();
    const { selectedLanguageId } = useLanguage();

    const { data: agency, isLoading, isError } = useGetApiV1ClientAgenciesByIdQuery({ id });

    const languageMap: Record<string, string> = {
        '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
        '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
        '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
    };

    if (isLoading) {
        return <LoadingOverlay fullScreen />;
    }

    if (isError || !agency) {
        router.push(paths.agencies.list);
        return null;
    }

    const {
        agencyName,
        workTime,
        agencyDescription,
        phoneNumber,
        whatsappPhoneNumber,
        telegramUserName,
        adress,
        image,
    } = agency;

    const lang = selectedLanguageId && languageMap[selectedLanguageId] ? languageMap[selectedLanguageId] : 'en';

    return (
        <>
            <SEO
                title={`${agencyName} | ${t('general.agencies')}`}
                description={agencyDescription || t('general.agencies-description')}
                url={`https://darxx.az/agency/${id}`}
                image={forceHttps(image) || 'https://darxx.az/logo.png'}
                lang={lang}
            />
            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="z-[1] relative w-full md:w-[925px] lg:w-[1240px] md:mx-auto">
                <div className="relative -mt-6 md:mt-0 flex flex-col md:flex-row items-center justify-between w-full">
                    <div className="md:w-[670px] z-[2] px-5 mt-4 md:mt-0 md:px-0">
                        <Hashtag label={t('general.agencies')} />
                        <h1 className="my-3 text-txt text-2xl md:text-[32px] font-bold">{agencyName}</h1>
                        <div className="flex gap-x-3">
                            <ClockIcon />
                            <p className="text-txt-60 text-xs md:text-sm font-semibold leading-5 tracking-[0.56px] whitespace-pre-wrap">{workTime}</p>
                        </div>
                        <p className="text-txt-60 text-sm md:text-base font-semibold leading-6 mt-2 max-w-[500px]">{agencyDescription}</p>
                        <div
                            className="flex items-start gap-x-5 w-full md:w-[416px] p-3 md:p-6 rounded-2xl bg-white mt-6"
                            style={{ boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)' }}
                        >
                            <ContactIcon />
                            <div className="flex flex-col gap-y-2 text-base">
                                <RenderIf condition={!!phoneNumber}>
                                    <a
                                        href={`tel:${phoneNumber}`}
                                        className="text-txt-80 font-bold leading-6 tracking-[0.64px] flex gap-x-4"
                                    >
                                        {formatPhoneNumber(phoneNumber)}
                                        <PhoneIcon />
                                    </a>
                                </RenderIf>
                                <RenderIf condition={!!whatsappPhoneNumber}>
                                    <a
                                        href={`https://wa.me/${whatsappPhoneNumber}`}
                                        className="text-txt-80 font-bold leading-6 tracking-[0.64px] flex items-center gap-x-4"
                                    >
                                        {formatPhoneNumber(whatsappPhoneNumber)}
                                        <WhatsappIcon />
                                    </a>
                                </RenderIf>
                                <RenderIf condition={!!telegramUserName}>
                                    <a
                                        href={`https://t.me/${telegramUserName}`}
                                        className="text-txt-80 font-bold leading-6 tracking-[0.64px] flex items-center gap-x-4"
                                    >
                                        @{telegramUserName}
                                        <TelegramIcon />
                                    </a>
                                </RenderIf>
                                <p className="max-w-[220px] text-sm font-semibold text-txt-40 leading-5">{adress}</p>
                            </div>
                        </div>
                    </div>
                    <RenderIf condition={!!image}>
                        <div className="relative -order-1 md:order-2 w-full h-[240px] md:w-[400px] md:h-[400px] md:rounded-[32px] overflow-hidden">
                            <Image
                                src={forceHttps(image)}
                                alt="Agency"
                                fill
                                className="object-cover"
                                style={{ boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)' }}
                            />
                        </div>
                    </RenderIf>
                </div>
                <AgencyAdvertList />
            </div>
        </>
    );
};

export default AgencyPage;
