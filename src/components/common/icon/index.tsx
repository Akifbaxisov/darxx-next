'use client';

import { BanIcon, icons } from 'lucide-react';
import React from 'react';

interface IconProps {
    name: string;
    color?: string;
    size?: number;
    className?: string;
}

const Icon = ({ name, color, size, className }: IconProps) => {
    if (!(name in icons)) {
        return <BanIcon color={color} size={size} className={className} />;
    }

    const LucideIcon = icons[name as keyof typeof icons];
    return <LucideIcon color={color} size={size} className={className} />;
};

export default Icon;
