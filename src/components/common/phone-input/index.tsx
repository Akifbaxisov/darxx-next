'use client';

import * as React from 'react';
import * as RPNInput from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';
import { CheckIcon, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/common/button/default';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/common/command';
import { Input, InputProps } from '@/components/common/input/default';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/common/popover';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../scroll-area';
import { useTranslation } from 'react-i18next';
import { RenderIf } from '../render-if';

type PhoneInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> &
    Omit<RPNInput.Props<typeof RPNInput.default>, 'onChange'> & {
        onChange?: (value: RPNInput.Value) => void;
        label?: string;
        onCountryChange?: (value: RPNInput.Country) => void;
    };

const PhoneInput = React.forwardRef<typeof RPNInput.default, PhoneInputProps>(
    ({ className, onChange, label, onCountryChange, ...props }, ref) => {
        return (
            <>
                <RenderIf condition={!!label}>
                    <label className="text-txt-40 text-sm md:text-base font-light">{label}</label>
                </RenderIf>
                <RPNInput.default
                    ref={ref as any}
                    className={cn('flex', className)}
                    flagComponent={FlagComponent}
                    countrySelectComponent={(csProps) => (
                        <CountrySelect
                            {...csProps}
                            onChange={(value) => {
                                csProps.onChange(value);
                                onCountryChange?.(value);
                            }}
                        />
                    )}
                    inputComponent={InputComponent}
                    onChange={(value) => onChange?.(value ?? ('' as any))}
                    {...props}
                />
            </>
        );
    }
);

PhoneInput.displayName = 'PhoneInput';

const InputComponent = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => (
        <Input
            ref={ref}
            className={cn(
                'rounded-none border-0 border-b border-txt-40 hover:border-brend outline-none ring-offset-0 focus-visible:ring-transparent',
                className
            )}
            {...props}
        />
    )
);
InputComponent.displayName = 'InputComponent';

type CountrySelectOption = { label: string; value: RPNInput.Country };

type CountrySelectProps = {
    disabled?: boolean;
    value: RPNInput.Country;
    onChange: (value: RPNInput.Country) => void;
    options: CountrySelectOption[];
};

const CountrySelect = ({ disabled, value, onChange, options }: CountrySelectProps) => {
    const { t } = useTranslation();
    const handleSelect = React.useCallback(
        (country: RPNInput.Country) => onChange(country),
        [onChange]
    );

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    className={cn(
                        'group flex gap-1 rounded-none px-3 bg-transparent border-0 border-b border-txt-40 hover:border-brend hover:bg-primary/10',
                        disabled ? 'cursor-not-allowed' : ''
                    )}
                    disabled={disabled}
                >
                    <FlagComponent country={value} countryName={value} />
                    <ChevronsUpDown
                        className={cn(
                            '-mr-2 h-4 w-4 opacity-50 group-hover:!text-brend duration-75',
                            disabled ? 'hidden' : 'opacity-100'
                        )}
                    />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0">
                <Command>
                    <CommandInput placeholder={t('general.search-country')} />
                    <CommandList>
                        <ScrollArea className="h-72">
                            <CommandEmpty>{t('general.no-results-found')}</CommandEmpty>
                            <CommandGroup>
                                {options
                                    .filter((x) => x.value)
                                    .map((option) => (
                                        <CommandItem
                                            key={option.value}
                                            className="gap-2 cursor-pointer hover:bg-primary/10"
                                            onSelect={() => handleSelect(option.value)}
                                        >
                                            <FlagComponent country={option.value} countryName={option.label} />
                                            <span className="flex-1 text-sm">{option.label}</span>
                                            {option.value && (
                                                <span className="text-foreground/50 text-sm">
                                                    {`+${RPNInput.getCountryCallingCode(option.value)}`}
                                                </span>
                                            )}
                                            <CheckIcon
                                                className={cn(
                                                    'ml-auto h-4 w-4',
                                                    option.value === value ? 'opacity-100' : 'opacity-0'
                                                )}
                                            />
                                        </CommandItem>
                                    ))}
                            </CommandGroup>
                        </ScrollArea>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

const FlagComponent = ({ country, countryName }: RPNInput.FlagProps) => {
    const Flag = flags[country];
    return (
        <span className="bg-foreground/20 flex h-4 w-6 overflow-hidden rounded-sm">
            {Flag && <Flag title={countryName} />}
        </span>
    );
};
FlagComponent.displayName = 'FlagComponent';

export { PhoneInput };
