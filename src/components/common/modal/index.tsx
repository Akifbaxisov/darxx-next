'use client';

import { Dialog, Transition } from '@headlessui/react';
import { cn } from '@/lib/utils';
import { XIcon } from 'lucide-react';
import React, { Fragment } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    modalClassName?: string;
    modalContainerClassName?: string;
}

const Modal = ({
    isOpen,
    onClose,
    children,
    modalContainerClassName,
    modalClassName,
}: ModalProps) => {
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog
                as="div"
                className={cn('relative z-[55]', modalContainerClassName)}
                onClose={onClose}
            >
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-page-color" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel
                                className={cn('relative', modalClassName)}
                                style={{
                                    boxShadow: '1px 4px 16px 0px rgba(0, 0, 0, 0.15)',
                                }}
                            >
                                {children}
                                <button
                                    type="button"
                                    aria-label="Close"
                                    className="absolute right-4 top-4 z-20"
                                    onClick={onClose}
                                >
                                    <XIcon className="w-6 h-6 text-brend" />
                                </button>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default Modal;
