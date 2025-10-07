'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import ButtonPrimary from '@/components/common/button/primary';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/common/form';
import { Input } from '@/components/common/input/default';
import Modal from '@/components/common/modal';
import { useModal } from '@/hooks/use-modal';
import { TFunction } from 'i18next';
import { useForm } from 'react-hook-form';

import { useTranslation } from 'react-i18next';
import { usePostApiV1ClientPaymentsInitializeIncreaseBalancePaymentMutation } from '@/service/api/allApis';
import { toast } from 'sonner';
import z from 'zod';

const getSchema = (t: TFunction<'translation', undefined>) =>
  z.object({
    amount: z.preprocess(
      (a) => parseFloat(z.any().parse(a)),
      z
        .number({
          message: t('validation.field-required', { field: t('general.amount') }),
        })
        .min(1, t('validation.positive', { field: t('general.amount'), value: 1 })),
    ),
  });

const IncreaseBalanceModal = () => {
  const { isOpen, type, onClose } = useModal();
  const isModalOpen = isOpen && type === 'increaseBalance';
  const { t } = useTranslation();
  const [mutate, { isLoading }] =
    usePostApiV1ClientPaymentsInitializeIncreaseBalancePaymentMutation();

  const form = useForm({
    defaultValues: {
      amount: '',
    },
    resolver: zodResolver(getSchema(t)),
  });

  const onSubmit = async (values: { amount: string }) => {
    mutate({ amount: parseFloat(values.amount) })
      .unwrap()
      .then((res) => {
        const { redirectUrl } = res as { redirectUrl: string };
        if (redirectUrl) window.location.href = redirectUrl;
        onClose();
      })
      .catch((e) => {
        const errorMessage =
          e?.data?.title ?? e?.data?.Title ?? t('general.something-went-wrong');
        toast.error(errorMessage);
      });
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
          <div className="w-full mt-6">
            <h5 className="text-brend uppercase border-y border-brend w-full text-center py-1 md:py-2">
              {t('cabinet.payment.increase-balance')}
            </h5>
            <div className="mt-4 md:mt-8">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start">
                    <FormLabel className="text-left">{t('general.amount')}</FormLabel>
                    <FormControl className="w-full">
                      <Input
                        {...field}
                        type="number"
                        placeholder={t('general.enter')}
                        className="rounded-none focus-visible:ring-transparent w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <ButtonPrimary
            disabled={isLoading}
            type="submit"
            className="w-full"
            text={t('general.pay')}
          />
        </form>
      </Form>
    </Modal>
  );
};

export default IncreaseBalanceModal;
