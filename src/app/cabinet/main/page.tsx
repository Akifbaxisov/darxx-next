'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { useSelector } from 'react-redux';

import CabinetLayout from '../layout';
import ButtonPrimary from '@/components/common/button/primary';
import IncreaseBalanceModal from '@/layout/increase-balance-modal';
import { useModal } from '@/hooks/use-modal';
import { cn, formatDate, formatPrice } from '@/lib/utils';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/common/table';
import { useGetApiV1ClientPaymentsGetUserPurchasesHistoryQuery } from '@/service/api/allApis';
import ShortenedId from '@/components/common/shorten-id';
import CopyButton from '@/components/common/copy';
import { RenderIf } from '@/components/common/render-if';
import { UserType } from '@/types';
import { selectUser } from '@/store/features/userSlice';
import { paths } from '@/lib/constants/paths';

const PaymentType = {
    WithUserBalance: 'with-balance',
    WithMoney: 'with-card',
};

const OperationType = {
    MakeVipAd: 'make-vip-ad',
    MakePremiumAd: 'make-permium-ad',
    ForwardAd: 'forward-ad',
    IncreaseBalance: 'increase-balance',
    SubscribeToPlan: 'subscribe-to-plan',
    ReactivateAds: 'reactivate-ad',
    PostAds: 'post-ad',
};

export default function CabinetMainPage() {
    const { t } = useTranslation();
    const { user } = useSelector(selectUser);
    const { onOpen } = useModal();
    const { data } = useGetApiV1ClientPaymentsGetUserPurchasesHistoryQuery({ isPaginated: false });
    const isAgency = user?.userType === UserType.AGENCY;

    return (
        <CabinetLayout>
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-5 mt-6 md:mt-0">
                <div className="lg:col-span-2 p-2 md:p-5 border border-dark-20">
                    <p className="pb-3 border-b border-dark-20 text-dark text-base md:text-lg font-semibold">
                        {t('cabinet.current-balance')}:
                    </p>
                    <p className="my-4 md:my-8 text-dark text-xl md:text-[32px] font-semibold">
                        {formatPrice(user?.balance)} AZN
                    </p>
                    <ButtonPrimary
                        onClick={() => onOpen('increaseBalance')}
                        text={t('cabinet.payment.increase-balance')}
                        className="w-fit px-2.5 py-2 rounded-md"
                    />
                </div>
                <RenderIf condition={isAgency}>
                    <div className="lg:col-span-2 p-2 md:p-5 border border-dark-20">
                        <p className="pb-3 border-b border-dark-20 text-dark text-base md:text-lg font-semibold">
                            {t('cabinet.subscribe.remaining-advert-count')}:
                        </p>
                        <p className="my-4 md:my-8 text-dark text-xl md:text-[32px] font-semibold">
                            {user?.selectedPlan?.remainPlanAdsCount ?? 0}
                        </p>
                        <Link href={paths.cabinet.plan}>
                            <ButtonPrimary
                                text="Paketi seç"
                                className="w-fit px-2.5 py-2 rounded-md"
                            />
                        </Link>
                    </div>
                </RenderIf>
                <div
                    className={cn(
                        'p-2 md:p-5 border border-dark-20',
                        isAgency ? 'lg:col-span-3' : 'lg:col-span-5'
                    )}
                >
                    <p className="pb-3 border-b border-dark-20 text-dark text-base md:text-lg font-semibold">
                        {t('cabinet.advert-statistics')}:
                    </p>
                    <div className="flex justify-around items-center mt-5 md:mt-10">
                        <div className="w-[100px] h-[90px] p-2 md:p-2 text-xl md:text-3xl flex flex-col gap-y-2 items-center">
                            <span>{user?.activeAdsCount || 0}</span>
                            <p className="text-center text-xs md:text-xs">{t('cabinet.active-adverts')}</p>
                        </div>
                        <div className="h-10 bg-brend w-[1px]" />
                        <div className="w-[100px] h-[90px] p-2 md:p-2 text-xl md:text-3xl flex flex-col gap-y-2 items-center">
                            <span>{user?.rejectedAdsCount || 0}</span>
                            <p className="text-center text-xs md:text-xs">{t('cabinet.rejected-adverts')}</p>
                        </div>
                        <div className="h-10 bg-brend w-[1px]" />
                        <div className="w-[100px] h-[90px] p-2 md:p-2 text-xl md:text-3xl flex flex-col gap-y-2 items-center">
                            <span>{user?.expiredAdsCount || 0}</span>
                            <p className="text-center text-xs md:text-xs">{t('cabinet.expired-adverts')}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 p-2 md:p-5 md:pt-2 border border-dark-20">
                <Table>
                    <TableCaption className="text-xl mb-1">{t('cabinet.payment.history')}</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('cabinet.payment.transaction-id')}</TableHead>
                            <TableHead>{t('cabinet.payment.payment-type')}</TableHead>
                            <TableHead>{t('cabinet.payment.operation-type')}</TableHead>
                            <TableHead>{t('advert.advert-number')}</TableHead>
                            <TableHead>{t('advert.price')}</TableHead>
                            <TableHead>{t('general.date')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data?.items?.map((item, idx) => (
                            <TableRow key={idx}>
                                <TableCell className="flex gap-x-0.5 items-center">
                                    {item.transaction ? (
                                        <>
                                            <ShortenedId id={item.transaction} />
                                            <CopyButton text={item.transaction} />
                                        </>
                                    ) : (
                                        '-'
                                    )}
                                </TableCell>
                                <TableCell>
                                    {t(
                                        `cabinet.payment.${
                                            PaymentType[item.transactionType as keyof typeof PaymentType]
                                        }`
                                    )}
                                </TableCell>
                                <TableCell>
                                    {t(
                                        `cabinet.payment.${
                                            OperationType[item.transactionOperationType as keyof typeof OperationType]
                                        }`
                                    )}
                                </TableCell>
                                <TableCell>
                                    {item.adsId ? (
                                        <Link href={`/advert/${item.adsId}`} className="text-brend underline">
                                            {item.adsId}
                                        </Link>
                                    ) : (
                                        '-'
                                    )}
                                </TableCell>
                                <TableCell>
                                    <span className="text-brend">{formatPrice(item.totalPrice)} AZN</span>
                                </TableCell>
                                <TableCell>
                                    <span>
                                        {formatDate({ inputDate: item.purchaseDate ?? '', format: 'DD.MM.YYYY HH:mm' })}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <IncreaseBalanceModal />
        </CabinetLayout>
    );
}
