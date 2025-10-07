'use client';

import { HashLoader } from 'react-spinners';
import React from 'react';

type SpinnerProps = {
  size: number;
  color?: string;
  loading?: boolean;
  className?: string;
};

export const Spinner: React.FC<SpinnerProps> = ({
  size,
  color = 'white',
  loading = true,
  className = '',
}) => {
  return (
    <HashLoader
      color={color}
      loading={loading}
      size={size}
      aria-label="Loading Spinner"
      data-testid="loader"
      className={className}
    />
  );
};
