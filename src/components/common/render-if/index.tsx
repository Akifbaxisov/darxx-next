'use client';

import * as React from 'react';

interface RenderIfProps {
  condition: boolean;
  children: React.ReactNode | (() => React.ReactNode);
}

export const RenderIf: React.FC<RenderIfProps> = ({ condition, children }) => {
  if (!condition) return null;

  return <>{typeof children === 'function' ? children() : children}</>;
};
