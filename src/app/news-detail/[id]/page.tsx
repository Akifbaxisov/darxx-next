'use client';

import React from 'react';
import Hashtag from '@/components/common/hashtag';
import { useLanguage } from '@/hooks/use-language';
import { forceHttps, formatDate } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { useParams } from 'next/navigation';
import { useGetApiV1ClientBlogsByIdQuery } from '@/service/api/allApis';
import { FaRegCalendarAlt } from 'react-icons/fa';
import SEO from '@/components/common/seo';

const NewsDetailPage = () => {
    const { t } = useTranslation();
    const { selectedLanguageCode, selectedLanguageId } = useLanguage();
    const { id } = useParams() as { id: string };
    const { data, isLoading } = useGetApiV1ClientBlogsByIdQuery({ id: id! }) as any;

    const languageMap: Record<string, string> = {
        '431ddd7d-9bea-4bf6-b305-08dccab3297f': 'az',
        '8d27635f-b2d9-499c-b306-08dccab3297f': 'ru',
        '7caf7984-04ce-4e35-b307-08dccab3297f': 'en',
    };

    const lang =
        selectedLanguageId && languageMap[selectedLanguageId]
            ? languageMap[selectedLanguageId]
            : 'en';

    const itemDictionary = data?.blogDictionaryGetAllDtos?.find(
        (i: any) => i.languageId === selectedLanguageId
    );

    if (!itemDictionary || isLoading) return null;

    const { image, createAt } = data;
    const blogId = data?.id;
    const { title, description } = itemDictionary;

    return (
        <>
            <SEO
                title={`${title} | Darxx.az`}
                description={description || ''}
                url={`https://darxx.az/news/${blogId}`}
                image={image ? forceHttps(image) : 'https://darxx.az/logo.png'}
                lang={lang}
            />
            <div className="absolute top-0 left-0 w-full h-[1124px] md:bg-home"></div>
            <div className="z-[1] relative w-full md:w-[925px] lg:w-[1240px] md:mx-auto px-5 md:px-0">
                <div className="md:w-[670px] z-[2] mt-4 md:mt-0">
                    <Hashtag label={t('general.news')} />
                </div>
                <h1 className="my-3 md:my-6 text-[20px] md:text-[26px] lg:text-[32px] font-bold">
                    {title}
                </h1>
                <p className="text-txt-60 text-sm md:text-base flex gap-2 items-center">
                    <FaRegCalendarAlt size={20} />
                    {formatDate({
                        inputDate: createAt,
                        format: 'DD MMMM yyyy',
                        locale: selectedLanguageCode!,
                    })}
                </p>
                {image && (
                    <img
                        src={forceHttps(image)}
                        alt={title ?? ''}
                        height={100}
                        width={100}
                        loading="lazy"
                        className="w-full mt-4 md:mt-8"
                    />
                )}
                <p className="mt-4 md:mt-8 text-sm md:text-[18px] text-txt-60 leading-normal whitespace-pre-wrap">
                    {description}
                </p>
            </div>
        </>
    );
};

export default NewsDetailPage;
