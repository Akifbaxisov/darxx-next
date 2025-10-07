'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import ArrowDownIcon from '@/assets/icons/arrow-down.svg';
import { cn } from '@/lib/utils';
import { RenderIf } from '@/components/common/render-if';
import { XIcon } from 'lucide-react';

type Props = {
    className?: string;
    error?: string;
    options: { label: string; value: string | number }[];
    value?: string | number;
    onChange: (value: string | number | null) => void;
    loading?: boolean;
    searchable?: boolean;
    clearable?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

export const SelectUnderline = ({
    error,
    className,
    options,
    value,
    loading = false,
    onChange,
    searchable = false,
    clearable = false,
    ...props
}: Props) => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(value);
    const [searchTerm, setSearchTerm] = useState('');
    const selectRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
        setSearchTerm('');
    };

    const handleOptionClick = (option: { label: string; value: string | number }) => {
        onChange(option.value);
        setIsOpen(false);
    };

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(null);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setSelectedOption(value);
    }, [value]);

    const selectedOptionLabel =
        options.find((option) => option.value === selectedOption)?.label ?? t('general.select');

    const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
        <div className="w-full">
            <div className="relative" ref={selectRef}>
                <div
                    className={cn(
                        'max-w-full py-2 px-2.5 border-b border-txt-40 cursor-pointer placeholder:text-txt-40 placeholder:font-medium outline-none hover:border-primary/70 focus:border-primary duration-100 flex justify-between items-center gap-2',
                        className,
                    )}
                    onClick={toggleDropdown}
                    {...props}
                >
                    <span className="truncate">{t(selectedOptionLabel as any)}</span>

                    <div className="flex items-center gap-1">
                        <RenderIf condition={clearable && !!selectedOption}>
                            <XIcon
                                className="w-4 h-4 fill-txt-40 hover:fill-txt-100 cursor-pointer translate-y-0.5"
                                onClick={handleClear}
                            />
                        </RenderIf>
                        <ArrowDownIcon
                            className={cn(
                                'duration-150 fill-txt-40 w-5 h-2.5 translate-y-0.5',
                                isOpen && 'rotate-180',
                            )}
                        />
                    </div>
                </div>

                {isOpen && (
                    <div className="absolute z-10 left-0 right-0 bg-white border border-txt-40 shadow-lg mt-1 max-h-[180px] overflow-y-auto">
                        <RenderIf condition={searchable}>
                            <div className="px-2 pt-2 pb-1 sticky top-0 bg-white z-10">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={t('general.search')}
                                    className="w-full border border-txt-20 px-2 py-1 text-sm rounded outline-none"
                                />
                            </div>
                        </RenderIf>

                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <div
                                    key={option.value}
                                    onClick={() => handleOptionClick(option)}
                                    className="px-4 py-2 cursor-pointer hover:bg-primary/10"
                                >
                                    {t(option.label as string, { defaultValue: option.label as string })}
                                </div>
                            ))
                        ) : loading ? (
                            <div className="px-4 py-2 cursor-pointer">{t('general.loading')}</div>
                        ) : (
                            <div className="px-4 py-2 cursor-pointer">
                                {t('general.no-options')}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <p className="text-red-600 text-xs h-4 mt-1">{error}</p>
        </div>
    );
};
