'use client';

import CabinetLayout from '../layout';
import { useGetApiV1ClientPlansQuery } from '@/service/api/allApis';
import SubscibePlanItem from '@/components/common/plan-item';

export default function CabinetPlanPage() {
    const { data, isLoading } = useGetApiV1ClientPlansQuery({
        isPaginated: false,
    });

    return (
        <CabinetLayout>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
                {isLoading && (
                    <>
                        <SubscibePlanItem.Skeleton />
                        <SubscibePlanItem.Skeleton />
                        <SubscibePlanItem.Skeleton />
                    </>
                )}
                {data?.items?.map((item) => (
                    <SubscibePlanItem item={item} key={item.id} />
                ))}
            </div>
        </CabinetLayout>
    );
}
