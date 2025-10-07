'use client';

import Link from 'next/link';
import { Skeleton } from '@/components/common/skeleton';
import { forceHttps } from '@/lib/utils';
import { paths } from '@/lib/constants/paths';
import { DarxApplicationDtOsIdentityDtOsAdminAgencyUserGetDto } from '@/service/api/allApis';

interface IAgencyCardProps {
    agency: DarxApplicationDtOsIdentityDtOsAdminAgencyUserGetDto;
}

const AgencyCard = ({ agency }: IAgencyCardProps) => {
    const { image, agencyName, agencyDescription, id, adsCount } = agency;

    if (!adsCount) return null;

    return (
        <Link
            href={paths.agencies.view(String(id))}
            className="p-4 rounded-2xl border border-dark-20 bg-white flex justify-between items-center gap-x-4 max-h-[240px] hover:shadow-lg transition-all duration-300 ease-in-out"
        >
            <div className="flex flex-col justify-between gap-2 max-w-[70%]">
                <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-txt">{agencyName}</h4>
                <p className="text-brend font-semibold hover:opacity-60 transition cursor-pointer">
                    {`${adsCount} təklif`}
                </p>
                <div className="hidden md:block">
                    <p className="text-txt-60 text-sm font-medium line-clamp-4">
                        {agencyDescription}
                    </p>
                </div>
                <span className="text-sm text-primary underline hover:opacity-80 transition">
                    Daha ətraflı
                </span>
            </div>
            {image && (
                <img
                    src={forceHttps(image)}
                    width={100}
                    height={100}
                    className="w-24 h-20 md:h-24 lg:w-[200px] lg:h-full object-cover rounded-2xl shadow-sm"
                    alt="Agency"
                />
            )}
        </Link>
    );
};

AgencyCard.Skeleton = () => {
    return <Skeleton className="h-[200px] rounded-2xl border border-dark-20" />;
};

export default AgencyCard;
