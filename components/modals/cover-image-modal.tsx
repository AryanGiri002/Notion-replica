//this is the code of cover-image-modal.tsx(components/modals/cover-image-modal.tsx)
"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { useCoverImage } from "@/hooks/use-cover-image";
import { SingleImageDropzone } from "../upload/single-image";
import { useState } from "react";
import { useEdgeStore } from "@/lib/edgestore";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { UploaderProvider, type UploadFn } from "../upload/uploader-provider";
import { useCallback } from "react";

export const CoverImageModal = () => {
    const params = useParams();
    const update = useMutation(api.documents.update);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const coverImage = useCoverImage();
    const { edgestore } = useEdgeStore();

    const onClose = () => {
        setIsSubmitting(false);
        coverImage.onClose();
    };

    // Define the upload function that will be used by UploaderProvider
    const uploadFn: UploadFn = useCallback(
        async ({ file, onProgressChange, signal }) => {
            setIsSubmitting(true);
            
            const res = await edgestore.publicFiles.upload({
                file,
                signal,
                onProgressChange,
                options: {
                    replaceTargetUrl: coverImage.url
                }
            });

            // Update your document with the new cover image
            await update({
                id: params.documentId as Id<"documents">,
                coverImage: res.url,
            });

            setIsSubmitting(false);
            onClose();

            return res;
        },
        [edgestore, update, params.documentId,coverImage.url]
    );

    return (
        <Dialog open={coverImage.isOpen} onOpenChange={coverImage.onClose}>
            <DialogContent>
                <DialogHeader>
                    <h2 className="text-center text-lg font-semibold">
                        Cover Image
                    </h2>
                </DialogHeader>
                
                {/* Wrap SingleImageDropzone with UploaderProvider */}
                <UploaderProvider uploadFn={uploadFn} autoUpload>
                    <SingleImageDropzone
                        className="w-full h-full outline-none"
                        disabled={isSubmitting}
                        height={240}
                        width={460}
                        dropzoneOptions={{
                            maxSize: 1024 * 1024 * 2, // 2MB
                        }}
                    />
                </UploaderProvider>
            </DialogContent>
        </Dialog>
    );
};