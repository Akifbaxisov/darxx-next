'use client';

import { useState } from 'react';

type Props = {
  id: string;
};

export default function ShortenedId({ id }: Props) {
  const shortenId = (id: string) => {
    return id.length > 10 ? `${id.slice(0, 4)}...${id.slice(-4)}` : id;
  };

  const [shortId] = useState(() => shortenId(id));

  return <span className="text-black opacity-60">{shortId}</span>;
}
