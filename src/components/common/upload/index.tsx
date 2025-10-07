'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { Trash2Icon, RotateCwIcon, RotateCcwIcon } from 'lucide-react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { RenderIf } from '../render-if';
import type { FileWithPreview } from '@/types';

interface UploadProps {
    limit?: number;
    minSize?: number;
    type?: 'photo' | 'video';
    onChange?: (files: FileWithPreview[]) => void;
    error?: string;
    defaultFiles?: FileWithPreview[];
}

const Upload: React.FC<UploadProps> = ({
    limit = 10,
    minSize = 0,
    type = 'photo',
    error,
    onChange,
    defaultFiles,
}) => {
    const [files, setFiles] = useState<FileWithPreview[]>([]);
    const { t } = useTranslation();

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (files.length + acceptedFiles.length > limit) {
                return toast.warning(t('upload.limit-exceeded'));
            }
            const newFiles: FileWithPreview[] = acceptedFiles.map((file, index) => ({
                id: `${uuidv4()}-${file.name}-${file.size}`,
                preview: URL.createObjectURL(file),
                index: files.length + index,
                rotate: 0,
                file,
            }));
            setFiles((prev) => {
                const updatedFiles = [...prev, ...newFiles];
                onChange?.(updatedFiles);
                return updatedFiles;
            });
        },
        [files, limit, onChange, t]
    );

    const moveFile = (fromIndex: number, toIndex: number) => {
        const updatedFiles = [...files];
        const [movedFile] = updatedFiles.splice(fromIndex, 1);
        updatedFiles.splice(toIndex, 0, movedFile);
        updatedFiles.forEach((file, index) => {
            file.index = index;
        });
        setFiles(updatedFiles);
        onChange?.(updatedFiles);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        maxFiles: limit,
        minSize,
        accept: type === 'photo' ? { 'image/*': [] } : { 'video/*': [] },
        multiple: true,
        onDropRejected: (rejectedFiles) => {
            if (files.length + rejectedFiles.length > limit) {
                toast.warning(t('upload.limit-exceeded'));
            }
        },
    });

    const handleDelete = (fileId: string) => {
        setFiles((prev) => {
            const updatedFiles = prev.filter((f) => f.id !== fileId);
            onChange?.(updatedFiles);
            return updatedFiles;
        });
    };

    const handleRotate = (fileId: string, value: number) => {
        setFiles((prev) => {
            const updatedFiles = prev.map((f) => (f.id === fileId ? { ...f, rotate: (f.rotate + value) % 4 } : f));
            onChange?.(updatedFiles);
            return updatedFiles;
        });
    };

    useEffect(() => {
        if (defaultFiles && files.length === 0) {
            const newFiles = [...defaultFiles].sort((a, b) => a.index - b.index);
            setFiles(newFiles);
        }
    }, [defaultFiles, files.length]);

    const FileItem = ({ file, index }: { file: FileWithPreview; index: number }) => {
        const [, drag] = useDrag({ type: 'FILE', item: { index } });
        const [, drop] = useDrop({
            accept: 'FILE',
            hover: (item: { index: number }) => {
                if (item.index !== index) {
                    moveFile(item.index, index);
                    item.index = index;
                }
            },
        });

        return (
            <div
                ref={(node: HTMLDivElement | null) => {
                    drag(drop(node));
                }}
                className={cn(
                    'px-2 pt-8 pb-2 border-dashed border-2 overflow-hidden border-dark-20 rounded-md transition-all duration-200 cursor-grab'
                )}
                style={{ transition: 'transform 0.2s ease' }}
            >

                <div className="relative flex flex-col items-center">
                    {type === 'photo' ? (
                        <img
                            src={file.preview}
                            alt="preview"
                            loading="lazy"
                            className="w-full h-24 md:h-44 object-contain mb-2"
                            style={{ transform: `rotate(${file.rotate * 90}deg)` }}
                        />
                    ) : (
                        <video src={file.preview} className="w-full h-24 md:h-44 object-contain mb-2" controls />
                    )}
                    <p className="text-sm text-muted-foreground mt-2 z-20">
                        {index === 0 ? t(`upload.main-${type}`) : t(`upload.${type}`, { index: index + 1 })}
                    </p>
                    <RenderIf condition={type === 'photo'}>
                        <button
                            type="button"
                            className="absolute left-6 bottom-0 text-muted-foreground hover:text-gray-700 transition-colors"
                            onClick={() => handleRotate(file.id, 1)}
                        >
                            <RotateCwIcon className="w-5 h-5" />
                        </button>
                        <button
                            type="button"
                            className="absolute left-0 bottom-0 text-muted-foreground hover:text-gray-700 transition-colors"
                            onClick={() => handleRotate(file.id, -1)}
                        >
                            <RotateCcwIcon className="w-5 h-5" />
                        </button>
                    </RenderIf>
                    <button
                        type="button"
                        className="absolute right-0 bottom-0 text-red-600 hover:text-red-700 transition-colors text-sm rounded"
                        onClick={() => handleDelete(file.id)}
                    >
                        <Trash2Icon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        );
    };

    return (
        <DndProvider backend={HTML5Backend}>
            <div className="w-full my-8">
                {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
                <div
                    {...getRootProps()}
                    className={cn(
                        'p-8 border-dashed border-2 rounded-md mb-4 cursor-pointer',
                        isDragActive ? 'border-brend' : 'border-brend-20'
                    )}
                >
                    <input {...getInputProps()} />
                    <p className="text-center text-gray-500">{t(`upload.upload-${type}`)}</p>
                    <p className="text-center text-gray-500 text-sm">
                        {t('upload.limit', { count: limit - files.length })}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 overflow-hidden">
                    {files.map((file, index) => (
                        <FileItem key={file.id} file={file} index={index} />
                    ))}
                </div>
            </div>
        </DndProvider>
    );
};

export default Upload;
