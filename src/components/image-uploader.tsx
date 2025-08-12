"use client";

import { useRef, type ChangeEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { UploadCloud, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type ImageUploaderProps = {
  id: string;
  title: string;
  description: string;
  imagePreview: string | null;
  onImageUpload: (dataUrl: string) => void;
  onImageRemove: () => void;
};

export function ImageUploader({
  id,
  title,
  description,
  imagePreview,
  onImageUpload,
  onImageRemove,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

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
    // Reset file input to allow uploading the same file again
    event.target.value = "";
  };

  const handleUploadClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-2xl font-headline text-center">{title}</h3>
      <Card
        className="w-full h-full flex-grow shadow-md transition-shadow hover:shadow-lg"
        onClick={!imagePreview ? handleUploadClick : undefined}
      >
        <CardContent className="p-2 h-full">
          {imagePreview ? (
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
