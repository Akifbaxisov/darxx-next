'use client';

import React from 'react';

interface InputRequiredProps {
    renderIf?: boolean;
}

export const InputRequired: React.FC<InputRequiredProps> = ({ renderIf = true }) => {
    if (!renderIf) return null;
    return <span className="text-brend ml-0.5">*</span>;
};
