'use client';

import { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useAppDispatch, useAppSelector } from '@/store';
import { addBookmark, removeBookmark, selectBookmarks } from '@/store/features/bookmarksSlice';
import { selectUser } from '@/store/features/userSlice';
import {
    usePostApiV1ClientUserFavoritesAddToFavoriteByIdMutation,
    usePostApiV1ClientUserFavoritesRemoveFromFavoriteByIdMutation,
} from '@/service/api/allApis';

import { ReactComponent as BookmarkIcon } from 'assets/icons/bookmark-outline.svg';
import { ReactComponent as PrintIcon } from 'assets/icons/print.svg';
import { ReactComponent as ShareIcon } from 'assets/icons/share.svg';
import { SettingsIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/common/popover';
import PrintPopover from '@/components/common/print-popover';
import ShareSocialMedia from '@/components/common/share-social';
import { RenderIf } from '@/components/common/render-if';
import { paths } from '@/lib/constants/paths';
import { cn } from '@/lib/utils';

type Props = {
    showUpdateLink?: boolean;
};

const AdvertOperations = ({ showUpdateLink }: Props) => {
    const [mutateAddToFavorite] = usePostApiV1ClientUserFavoritesAddToFavoriteByIdMutation();
    const [mutateRemoveFromFavorite] = usePostApiV1ClientUserFavoritesRemoveFromFavoriteByIdMutation();

    const { bookmarks } = useAppSelector(selectBookmarks);
    const { user } = useAppSelector(selectUser);
    const dispatch = useAppDispatch();

    const { t } = useTranslation();
    const pathname = usePathname();
    const advertId = +(pathname?.split('/').pop() ?? 0);


    const bookmarked = bookmarks.includes(advertId);

    const toastOnSuccess = () => {
        toast.success(
            bookmarked ? t('success.removed-from-favorite') : t('success.added-to-favorite')
        );
    };

    const toastOnError = () => {
        toast.error(
            bookmarked ? t('error.remove-from-favorite') : t('error.add-to-favorite')
        );
    };

    const handleBookmarkClick = async (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();

        dispatch(bookmarked ? removeBookmark(advertId) : addBookmark(advertId));

        if (!user) {
            toastOnSuccess();
            return;
        }

        const promise = bookmarked
            ? mutateRemoveFromFavorite({ id: advertId })
            : mutateAddToFavorite({ id: advertId });

        promise
            .unwrap()
            .then(() => toastOnSuccess())
            .catch(() => toastOnError());
    };

    return (
        <div className="md:w-full ml-auto justify-end md:text-[20px] lg:text-2xl flex">
            <button
                onClick={handleBookmarkClick}
                className="flex items-center md:gap-x-2 font-bold lg:gap-x-4 text-txt-80 p-2 duration-150 hover:bg-brend/20 rounded-md"
            >
                <BookmarkIcon
                    className={cn(
                        'w-[22px] h-[22px] md:w-[25px] md:h-[25px] lg:w-[30px] lg:h-[30px]',
                        bookmarked && 'fill-brend'
                    )}
                />
            </button>

            <Popover>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        aria-label="Share"
                        className="flex items-center md:gap-x-2 font-bold lg:gap-x-4 text-txt-80 p-2 duration-150 hover:bg-brend/20 rounded-md"
                    >
                        <ShareIcon className="w-[22px] h-[22px] md:w-[25px] md:h-[25px] lg:w-[30px] lg:h-[30px]" />
                    </button>
                </PopoverTrigger>
                <PopoverContent>
                    <ShareSocialMedia />
                </PopoverContent>
            </Popover>

            <Popover>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        aria-label="Print"
                        className="flex items-center md:gap-x-2 font-bold lg:gap-x-4 text-txt-80 p-2 duration-150 hover:bg-brend/20 rounded-md"
                    >
                        <PrintIcon className="w-[22px] h-[22px] md:w-[25px] md:h-[25px] lg:w-[30px] lg:h-[30px]" />
                    </button>
                </PopoverTrigger>
                <PopoverContent className="max-w-[100vw] w-[480px]">
                    <PrintPopover />
                </PopoverContent>
            </Popover>

            <RenderIf condition={!!showUpdateLink}>
                <Link
                    href={paths.advert.update(String(advertId))}
                    className="flex items-center md:gap-x-2 font-bold lg:gap-x-4 text-txt-80 p-2 duration-150 hover:bg-brend/20 rounded-md"
                >
                    <SettingsIcon className="w-[22px] h-[22px] md:w-[25px] md:h-[25px] lg:w-[30px] lg:h-[30px] text-brend border-[1.5px] border-brend rounded-md" />
                </Link>
            </RenderIf>
        </div>
    );
};

export default AdvertOperations;
