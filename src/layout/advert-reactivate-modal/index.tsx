'use client';

import Modal from '@/components/common/modal';
import { useModal } from '@/hooks/use-modal';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { RadioGroup, RadioGroupItem } from '@/components/common/radio-group';
import { Label } from '@/components/common/label';
import ButtonPrimary from '@/components/common/button/primary';
import { usePutApiV1ClientAdsReactivateAdsByIdMutation } from '@/service/api/allApis';
import { formatPrice } from '@/lib/utils';
import { useSelector } from 'react-redux';
import { Form } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { selectUser } from '@/store/features/userSlice';
import { BsArrowClockwise } from 'react-icons/bs';
import { UserType } from '@/types';
import { RenderIf } from '@/components/common/render-if';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

type FormValues = {
  planId: string;
  paymentMethod: 'credit-card' | 'balance';
};

const AdvertReactivateModal = () => {
  const { isOpen, type, onClose, data: modalData } = useModal();
  const { user } = useSelector(selectUser);
  const [mutateReactivate, { isLoading }] = usePutApiV1ClientAdsReactivateAdsByIdMutation();
  const isAgency = user?.userType === UserType.AGENCY;
  const router = useRouter();
  const { t } = useTranslation();

  const form = useForm<FormValues>({
    defaultValues: {
      planId: '',
      paymentMethod: 'credit-card',
    },
  });

  const paymentMethod = form.watch('paymentMethod');
  const isModalOpen = isOpen && type === 'advertReactivate';
  const { reactivateData } = modalData;

  const onSubmit = async (values: FormValues) => {
    if (!reactivateData?.advertId) return;

    try {
      if (isAgency) {
        await mutateReactivate({ id: reactivateData.advertId }).unwrap();
        toast.success(t('success.advert-reactivate'));
        router.push('/');
      } else {
        const payWithBalance = values.paymentMethod === 'balance';
        const res = await mutateReactivate({
          id: reactivateData.advertId,
          payWithBalance,
        }).unwrap();

        if (payWithBalance) {
          toast.success(t('success.advert-create'));
          router.push('/');
        } else {
          const { paymentUrl } = res as { paymentUrl: string };
          if (paymentUrl) {
            window.location.href = paymentUrl;
            return;
          }
          throw new Error(t('general.something-went-wrong'));
        }
      }
    } catch (e: any) {
      const errorMessage =
        e?.data?.Detail ??
        e?.data?.title ??
        e?.data?.Title ??
        e?.data?.message ??
        t('general.something-went-wrong');
      toast.error(errorMessage);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onClose={onClose}
      modalContainerClassName="flex"
      modalClassName="w-full max-w-[550px] mx-6 bg-white rounded-2xl p-4 md:p-8"
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col justify-center items-center gap-y-7"
        >
          <div className="flex gap-x-2 items-center">
            <BsArrowClockwise className="w-8 h-8 fill-primary" />
            <h3 className="font-bold text-lg md:text-3xl">{t('advert.reactivate')}</h3>
          </div>
          <p className="w-full text-left">
            {isAgency
              ? t('advert.reactivate-agency-description')
              : t('advert.reactivate-description')}
          </p>
          <RenderIf condition={!isAgency}>
            <div className="w-full">
              <h5 className="text-brend uppercase border-y border-brend w-full text-center py-1 md:py-2">
                {t('advert.select-payment-type')}
              </h5>
              <div className="mt-4 md:mt-6">
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(value) =>
                    form.setValue('paymentMethod', value as 'credit-card' | 'balance')
                  }
                >
                  <div className="flex items-center space-x-6 md:text-lg pb-4 border-b border-brend-20 mb-3">
                    <RadioGroupItem value="credit-card" id="credit-card" />
                    <Label htmlFor="credit-card">{t('cabinet.payment.with-card')}</Label>
                  </div>
                  <RenderIf condition={!!user}>
                    <div className="flex items-center space-x-6 md:text-lg pb-4 border-b border-brend-20 mb-3">
                      <RadioGroupItem value="balance" id="balance" />
                      <Label htmlFor="balance">
                        {t('cabinet.payment.with-balance')} ({formatPrice(user?.balance)} AZN)
                      </Label>
                    </div>
                  </RenderIf>
                </RadioGroup>
              </div>
            </div>
          </RenderIf>
          <ButtonPrimary
            loading={isLoading}
            type="submit"
            className="w-full"
            text={t(isAgency ? 'general.continue' : 'general.pay')}
          />
        </form>
      </Form>
    </Modal>
  );
};

export default AdvertReactivateModal;
