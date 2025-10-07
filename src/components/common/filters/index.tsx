'use client'; // Interaktiv komponent olduğu üçün

import { cn, isInvalidValue } from '@/lib/utils';
import { IOption } from '@/types';

interface FiltersProps {
    options: (IOption & { count?: number })[];
    selectedOption: IOption;
    onOptionChange: (option: IOption) => void;
    wrapperClassName?: string;
}

const Filters = ({ options, selectedOption, onOptionChange, wrapperClassName }: FiltersProps) => {
    return (
        <div
            className={cn(
                'w-full flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-5 my-10 text-sm md:text-base',
                wrapperClassName
            )}
        >
            {options.map((option) => {
                const isSelected = selectedOption.value === option.value;
                return (
                    <button
                        key={option.value}
                        onClick={() => onOptionChange(option)}
                        style={{ boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}
                        className={cn(
                            'p-2 lg:px-3 flex items-center border border-transparent rounded transition-colors duration-200',
                            isSelected ? 'text-brend border-brend' : 'text-[#494749] hover:border-primary/60'
                        )}
                    >
                        <span>{option.label}</span>
                        {!isInvalidValue(option.count) && (
                            <span className="ml-1 text-muted-foreground">({option.count})</span>
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default Filters;
