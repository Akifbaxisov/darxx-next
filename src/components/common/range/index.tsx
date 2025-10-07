'use client';

import * as React from 'react';

interface RangeProps {
  label: string;
  minValue?: string;
  maxValue?: string;
  onChange: (values: { min: string; max: string }) => void;
}

const Range = ({ label, minValue = '', maxValue = '', onChange }: RangeProps) => {
  return (
    <div className="flex flex-col gap-y-1">
      <p className="font-medium text-txt">{label}</p>
      <div className="grid grid-cols-2 h-[42px] w-full">
        <input
          type="number"
          value={minValue}
          placeholder="min."
          className="h-full bg-dark-05 pl-2 outline-none border border-transparent border-r-txt-40 focus:border-primary"
          style={{ borderTopLeftRadius: '10.4px', borderBottomLeftRadius: '10.4px' }}
          onChange={(e) => onChange({ min: e.target.value, max: maxValue })}
        />
        <input
          type="number"
          value={maxValue}
          placeholder="max."
          className="h-full bg-dark-05 pl-2 outline-none border border-transparent focus:border-primary"
          style={{ borderTopRightRadius: '10.4px', borderBottomRightRadius: '10.4px' }}
          onChange={(e) => onChange({ min: minValue, max: e.target.value })}
        />
      </div>
    </div>
  );
};

export default Range;
