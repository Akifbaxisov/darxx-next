'use client';

import { cn } from '@/lib/utils';
import { Spinner } from '../spinner';

interface LoadingOverlayProps {
    fullScreen?: boolean;
}

export const LoadingOverlay = ({ fullScreen = false }: LoadingOverlayProps) => {
    return (
        <div
            className={cn(
                'w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[rgb(194,169,112)] to-[rgb(107,89,46)] flex items-center justify-center flex-col gap-y-4',
                fullScreen
                    ? 'absolute top-[70px] md:top-[132px] h-[calc(100vh-95px)] z-20'
                    : 'h-screen',
            )}
        >
            <Spinner size={100} />
        </div>
    );
};
