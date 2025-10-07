'use client';

import React from 'react';

interface AdvertAboutLabelItemProps {
    label: string;
    value: string;
    icon: JSX.Element;
}

const AdvertAboutLabelItem = ({ value, label, icon }: AdvertAboutLabelItemProps) => {
    return (
        <div className="w-full flex items-center gap-x-1 md:gap-x-3 p-2 md:py-4 md:px-3.5 pr-0 bg-white border border-dark-20 rounded-2xl">
            {icon}
            <div>
                <p className="text-txt-60 text-sm md:text-base font-semibold">{label}</p>
                <p className="text-brend text-base md:text-xl font-semibold">{value}</p>
            </div>
        </div>
    );
};

export default AdvertAboutLabelItem;
