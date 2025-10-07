'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface IHashtagProps {
    label: string;
    className?: string;
}

const Hashtag = ({ label, className }: IHashtagProps) => {
    return (
        <h2 className={cn('text-brend font-bold text-base uppercase tracking-[1.92px]', className)}>
            #{label}
        </h2>
    );
};

export default Hashtag;
