'use client'

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navigation = () => {
    return (
        <div className="grid md:hidden w-full grid-cols-2 gap-4 mb-6">
            <Link href="/" passHref>
                <a
                    className="flex flex-col gap-y-5 justify-center items-center h-[150px] border border-white"
                    style={{ boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)' }}
                >
                    <Image
                        src="/assets/icons/agent.svg"
                        alt="Aqentlik"
                        width={40}
                        height={40}
                    />
                    <p className="text-txt text-[18px] font-medium tracking-[0.72px]">
                        Aqentlik
                    </p>
                </a>
            </Link>

            <Link href="/" passHref>
                <a
                    className="flex flex-col gap-y-5 justify-center items-center h-[150px] border border-white"
                    style={{ boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)' }}
                >
                    <Image
                        src="/assets/icons/building.svg"
                        alt="Yaşayış kompleksləri"
                        width={40}
                        height={40}
                    />
                    <p className="text-txt text-[18px] font-medium tracking-[0.72px] w-3/4 text-center">
                        Yaşayış kompleksləri
                    </p>
                </a>
            </Link>

            <Link href="/" passHref>
                <a
                    className="flex flex-col gap-y-5 justify-center items-center h-[150px] border border-white"
                    style={{ boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)' }}
                >
                    <Image
                        src="/assets/icons/news.svg"
                        alt="Xəbərlər"
                        width={40}
                        height={40}
                    />
                    <p className="text-txt text-[18px] font-medium tracking-[0.72px] w-3/4 text-center">
                        Xəbərlər
                    </p>
                </a>
            </Link>

            <Link href="/" passHref>
                <a
                    className="flex flex-col gap-y-5 justify-center items-center h-[150px] border border-white"
                    style={{ boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)' }}
                >
                    <Image
                        src="/assets/icons/service.svg"
                        alt="Xidmətlər"
                        width={40}
                        height={40}
                    />
                    <p className="text-txt text-[18px] font-medium tracking-[0.72px]">
                        Xidmətlər
                    </p>
                </a>
            </Link>
        </div>
    );
};

export default Navigation;
