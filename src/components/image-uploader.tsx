
"use client";

import { useRef, type ChangeEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { UploadCloud, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/**
 * @fileoverview A reusable React component for uploading and previewing images.
 * It provides a user-friendly interface for selecting a file from the local
 * system, displaying a preview, and removing the selected image. It handles
 * the conversion of the image file to a Base64 data URI for processing.
 */

/**
 * Props for the ImageUploader component.
 * @typedef {object} ImageUploaderProps
 * @property {string} id - A unique ID for the file input element.
 * @property {string} title - The title text to display on the uploader card.
 * @property {string} description - The descriptive text to guide the user.
 * @property {string | null} imagePreview - The Base64 data URI of the image to preview. If null, the upload prompt is shown.
 * @property {(dataUrl: string) => void} onImageUpload - Callback function triggered when an image is successfully uploaded.
 * @property {() => void} onImageRemove - Callback function triggered when the remove button is clicked.
 */
type ImageUploaderProps = {
  id: string;
  title: string;
  description: string;
  imagePreview: string | null;
  onImageUpload: (dataUrl: string) => void;
  onImageRemove: () => void;
};

/**
 * A component that provides a UI for uploading, previewing, and removing an image.
 * @param {ImageUploaderProps} props - The props for the component.
 * @returns {JSX.Element} The rendered image uploader component.
 */
export function ImageUploader({
  id,
  title,
  description,
  imagePreview,
  onImageUpload,
  onImageRemove,
}: ImageUploaderProps) {
  // A ref to programmatically access the hidden file input element.
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Handles the file input change event. It reads the selected file
   * as a data URI and calls the onImageUpload callback.
   * @param {ChangeEvent<HTMLInputElement>} event - The file input change event.
   */
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === "string") {
          onImageUpload(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
    // Reset file input to allow uploading the same file again if needed.
    event.target.value = "";
  };

  /**
   * Programmatically triggers a click on the hidden file input.
   */
  const handleUploadClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-2xl font-headline text-center">{title}</h3>
      <Card
        className="w-full h-full flex-grow shadow-md transition-shadow hover:shadow-lg"
        // The upload click is only triggered if there's no image preview.
        onClick={!imagePreview ? handleUploadClick : undefined}
      >
        <CardContent className="p-2 h-full">
          {imagePreview ? (
            // Display the image preview if an image is uploaded.
            <div className="relative group aspect-square w-full rounded-md overflow-hidden">
              <Image
                src={imagePreview}
                alt="Image preview"
                fill
                className="object-contain"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={onImageRemove}
                  aria-label="Remove image"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ) : (
            // Display the upload prompt if no image is present.
            <div
              className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-md aspect-square h-full cursor-pointer hover:bg-accent/10 hover:border-accent transition-colors p-4"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleUploadClick()}
            >
              <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground text-center font-body">
                {description}
              </p>
              <p className="text-accent-foreground font-semibold mt-2 text-primary">
                Click or tap to upload
              </p>
            </div>
          )}
          {/* The actual file input is hidden and controlled via the ref. */}
          <input
            id={id}
            ref={inputRef}
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={handleFileChange}
          />
        </CardContent>
      </Card>
    </div>
  );
}
