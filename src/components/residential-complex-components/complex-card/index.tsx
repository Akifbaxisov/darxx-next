'use client';

import { ReactComponent as KeyIcon } from 'assets/icons/key.svg';
import { ReactComponent as LocationIcon } from 'assets/icons/location.svg';
import ComplexImg from 'assets/images/temp-12.png';
import { RenderIf } from '@/components/common/render-if';
import { Skeleton } from '@/components/common/skeleton';
import { paths } from '@/lib/constants/paths';
import { forceHttps } from '@/lib/utils';
import Link from 'next/link';
import { DarxApplicationDtOsResidentialComplexDtOsResidentialComplexGetAllDto } from '@/service/api/allApis';
import Image from 'next/image';

const ComplexCard = ({
    item,
}: {
    item: DarxApplicationDtOsResidentialComplexDtOsResidentialComplexGetAllDto;
}) => {
    const { title, description, minPrice, mainImage, adress, id, deliveryDate } = item;

    return (
        <Link
            href={paths.residentialComplexes.view(id)}
            className="relative flex items-center justify-between cursor-pointer group overflow-hidden rounded-lg shadow-md h-[150px] md:h-[280px]"
        >
            <div className="w-[170px] md:w-[420px]  z-[2] pl-3 md:pl-5 py-2 md:py-4">
                <h2 className="text-xs md:text-[28px] font-bold leading-normal text-txt">
                    {title}
                </h2>
                <p className="text-brend text-[10px] md:text-[23px] font-semibold mt-1 md:mt-3 mb-1 md:mb-5">
                    {minPrice} AZN-dən
                </p>
                <p className="text-txt-60 text-[8px] md:text-base font-semibold md:leading-6 line-clamp-3">
                    {description}
                </p>
                <div className="flex justify-between mt-1 md:mt-3 text-dark-60 text-[8px] md:text-base">
                    <p className="flex items-center gap-x-2 underline">
                        <LocationIcon className="w-3 h-[17px] fill-dark-60" />
                        {adress}
                    </p>
                    <RenderIf condition={!!deliveryDate}>
                        <p className="flex items-center gap-x-2">
                            <KeyIcon />
                            {deliveryDate}
                        </p>
                    </RenderIf>
                </div>
            </div>
            <Image
                src={mainImage ? forceHttps(mainImage) : ComplexImg}
                alt="Complex Logo"
                fill
                className="absolute right-0 top-0 bottom-0 h-full w-full md:w-[900px] group-hover:scale-110 duration-200 object-cover rounded-md overflow-hidden"
            />
            <div
                style={{
                    background:
                        'linear-gradient(90deg, #FFF 28.48%, rgba(255, 255, 255, 0.00) 79.9%)',
                }}
                className="w-full h-full absolute left-0 top-0 rounded-l-md"
            ></div>
        </Link>
    );
};

ComplexCard.Skeleton = function () {
    return <Skeleton className="w-full h-[150px] md:h-[280px]" />;
};

export default ComplexCard;
