'use client';

import React from 'react';
import {
    DarxApplicationDtOsPlanDtOsPlanGetDto,
    usePatchApiV1ClientPlansCancelSubscriptionByIdMutation,
    usePostApiV1ClientPaymentsInitializeSubscribeToPlanPaymentMutation,
} from '@/service/api/allApis';
import ButtonOutline from '../button/outline';
import { cn, formatDate, formatPrice } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/features/userSlice';
import { Skeleton } from '../skeleton';
import { toast } from 'sonner';
import { RenderIf } from '../render-if';

type Props = {
    item: DarxApplicationDtOsPlanDtOsPlanGetDto;
};

const SubscibePlanItem: React.FC<Props> & { Skeleton: React.FC } = ({ item }) => {
    const { user } = useSelector(selectUser);
    const [mutatePayment, { isLoading }] =
        usePostApiV1ClientPaymentsInitializeSubscribeToPlanPaymentMutation();
    const [mutateCancelSubscription, { isLoading: isCancelLoading }] =
        usePatchApiV1ClientPlansCancelSubscriptionByIdMutation();

    const { name, price, maxPosts, planBalanceForPurchases, durationInDays } = item;
    const { t } = useTranslation();
    const isActive = user?.selectedPlan?.id === item.id;

    const handleSubscribe = () => {
        mutatePayment({ planId: item.id })
            .unwrap()
            .then((res) => {
                const { redirectUrl } = res as { redirectUrl: string };
                if (redirectUrl) {
                    window.location.href = redirectUrl;
                    return;
                }
                toast.error(t('general.something-went-wrong'));
            })
            .catch((e) => {
                const errorMessage =
                    e?.data?.Detail ??
                    e?.data?.title ??
                    e?.data?.Title ??
                    t('general.something-went-wrong');
                toast.error(errorMessage);
            });
    };

    const handleCancelSubscription = () => {
        if (!confirm(t('cabinet.subscribe.cancel-confirm'))) return;

        mutateCancelSubscription({
            id: user?.selectedPlan?.id ?? '',
        })
            .unwrap()
            .then(() => {
                window.location.reload();
            })
            .catch((e) => {
                const errorMessage =
                    e?.data?.Detail ??
                    e?.data?.title ??
                    e?.data?.Title ??
                    t('general.something-went-wrong');
                toast.error(errorMessage);
            });
    };

    return (
        <div
            className={cn(
                'py-4 px-2 md:py-5 md:px-5 border border-dark-20 bg-[#FBF6F6] relative',
                isActive && 'border-green-400 bg-green-100/50',
            )}
        >
            <h2 className="text-center text-dark text-lg font-semibold mb-2 md:mb-4">{name}</h2>
            <p className="text-center text-xl md:text-2xl font-semibold mb-3">
                {formatPrice(price)} AZN
            </p>
            <div className="w-full h-[1px] border-b border-dark-20" />
            <div className="my-4 md:my-6 flex flex-col md:gap-y-3 gap-y-2 min-h-[108px]">
                <p className="flex items-center gap-x-3 text-lg font-medium text-dark">
                    <CheckedIcon /> {maxPosts} {t('cabinet.subscribe.advert-count')}
                </p>
                <p className="flex items-center gap-x-3 text-lg font-medium text-dark">
                    <CheckedIcon /> {t('cabinet.subscribe.active-until')} {durationInDays}{' '}
                    {t('general.day')}
                </p>
                {!!planBalanceForPurchases && (
                    <p className="flex items-center gap-x-3 text-lg font-medium text-dark">
                        <CheckedIcon /> {formatPrice(planBalanceForPurchases)} AZN{' '}
                        {t('cabinet.subscribe.additional-balance')}
                    </p>
                )}
                <RenderIf condition={isActive}>
                    <p className="text-sm">
                        {t('cabinet.subscribe.subscription-date')}: {formatDate({
                            inputDate: user?.selectedPlanPurchaseDate ?? '',
                            format: 'DD MMMM YYYY',
                        })}
                    </p>
                    <p className="text-sm">
                        {t('cabinet.subscribe.expire-date')}: {formatDate({
                            inputDate: user?.selectedPlan?.expireDate ?? '',
                            format: 'DD MMMM YYYY',
                        })}
                    </p>
                </RenderIf>
            </div>
            <RenderIf condition={!user?.selectedPlan}>
                <ButtonOutline
                    onClick={handleSubscribe}
                    className="w-full rounded-lg mt-auto"
                    text={t('general.select')}
                    loading={isLoading}
                />
            </RenderIf>
            <RenderIf condition={isActive}>
                <ButtonOutline
                    onClick={handleCancelSubscription}
                    className="w-full rounded-lg mt-auto"
                    text={t('general.cancel')}
                    loading={isCancelLoading}
                />
            </RenderIf>
        </div>
    );
};

SubscibePlanItem.Skeleton = () => <Skeleton className="w-full h-[300px] md:h-[330px]" />;

export default SubscibePlanItem;

const CheckedIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="16" viewBox="0 0 22 16" fill="none">
        <path
            d="M3.76777 5.35333L3.41421 4.99977L3.06066 5.35333L1.64645 6.76754L1.29289 7.12109L1.64645 7.47465L7.3033 13.1315L8.71751 14.5457L9.07107 14.8993L9.42462 14.5457L10.8388 13.1315L20.7383 3.23201L21.0919 2.87845L20.7383 2.5249L19.3241 1.11069L18.9706 0.757133L18.617 1.11069L9.07107 10.6566L3.76777 5.35333Z"
            fill="#05FB00"
            stroke="#05FB00"
        />
    </svg>
);
