'use client';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';

export default function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500); // Reset copied state after 1.5 seconds
    };

    return (
        <div
            onClick={handleCopy}
            className="w-4 h-4 flex items-center justify-center bg-[#b1924c] rounded-md  cursor-pointer relative transition duration-300"
        >
            {/* New Copy Icon (Paper) */}
            <div
                className={`absolute transition-transform duration-200 ${
                    copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
                }`}
            >
                <CopyIcon className="w-2.5 h-2.5" color="white" />
            </div>
            {/* Check Icon */}
            <div
                className={`absolute transition-transform duration-200 ${
                    copied ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
            >
                <CheckIcon className="w-2.5 h-2.5" color="white" />
            </div>
        </div>
    );
}
