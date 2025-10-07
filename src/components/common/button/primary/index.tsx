'use client';

import { RenderIf } from '@/components/common/render-if';
import { Spinner } from '@/components/common/spinner';
import { cn } from '@/lib/utils';
import React, { ButtonHTMLAttributes } from 'react';

interface ButtonPrimaryProps {
    text?: string;
    disabled?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
    className?: string;
    onClick?: () => void;
    type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

const ButtonPrimary = ({
    onClick,
    loading,
    text,
    disabled,
    icon,
    className,
    type = 'button',
}: ButtonPrimaryProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={cn(
                'h-10 md:h-12 cursor-pointer bg-primary w-full disabled:opacity-80 flex items-center justify-center gap-x-3 text-white font-bold tracking-[0.64px] rounded-[14px] md:hover:bg-primary/80 duration-100',
                className,
            )}
            disabled={disabled || loading}
        >
            <RenderIf condition={!!loading}>
                <Spinner size={14} color="#fff" />
            </RenderIf>
            {icon}
            {text}
        </button>
    );
};

export default ButtonPrimary;
