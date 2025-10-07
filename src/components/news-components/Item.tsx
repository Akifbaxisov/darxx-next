'use client';

import { Skeleton } from '@/components/common/skeleton';
import { useLanguage } from '@/hooks/use-language';
import { paths } from '@/lib/constants/paths';
import { forceHttps, formatDate } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { DarxApplicationDtOsBlogDtOsBlogGetAllDto } from '@/service/api/allApis';

type Props = {
    item: DarxApplicationDtOsBlogDtOsBlogGetAllDto;
};

const BlogItem = ({ item }: Props) => {
    const { t } = useTranslation();
    const { selectedLanguageCode, selectedLanguageId } = useLanguage();
    const itemDictionary = item.blogDictionaryGetAllDtos?.find(
        (i) => i.languageId === selectedLanguageId,
    );

    if (!itemDictionary) return null;

    const { id, image, createAt } = item;
    const { title, miniDescription } = itemDictionary;

    return (
        <div className="p-3 md:p-5 lg:p-8 grid group first:md:col-span-2 grid-cols-[140px,1fr] md:grid-cols-1 first:md:grid-cols-[380px,1fr] gap-x-5 bg-white rounded-xl shadow-[1px_4px_16px_0px_rgba(0,0,0,0.15)]">
            <img
                src={forceHttps(image)}
                alt="Blog"
                width={250}
                height={320}
                loading="eager"
                className="group-first:md:min-h-[320px] min-h-[115px] md:min-h-[250px] w-full object-cover rounded-[10px] h-full"
            />
            <div>
                <p className="text-txt-60 text-[10px] md:text-base md:mt-4 group-first:mt-0">
                    {formatDate({
                        inputDate: createAt!,
                        format: 'DD MMMM yyyy',
                        locale: selectedLanguageCode!,
                    })}
                </p>
                <h2 className="text-[#1C2026] font-medium text-sm md:text-[26px] lg:text-[32px] leading-normal my-2 md:my-4">
                    {title}
                </h2>
                <p className="hidden md:block text-txt-60 text-base mb-2 md:mb-4">
                    {miniDescription}
                </p>
                <Link
                    href={paths.news.view(id)}
                    className="text-brend underline text-[12px] md:text-base"
                >
                    {t('general.continue-to-read')}
                </Link>
            </div>
        </div>
    );
};

BlogItem.Skeleton = function () {
    return (
        <Skeleton className="first:col-span-2 w-full h-[140px] first:md:h-[380px] md:h-[740px]" />
    );
};

export default BlogItem;
