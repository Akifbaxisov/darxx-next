'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface IHashtagHomeProps {
    label: string;
    className?: string;
}

const HashtagHome = ({ label, className }: IHashtagHomeProps) => {
    return (
        <h1 className={cn('text-brend font-bold text-base uppercase tracking-[1.92px]', className)}>
            #{label}
        </h1>
    );
};

export default HashtagHome;
