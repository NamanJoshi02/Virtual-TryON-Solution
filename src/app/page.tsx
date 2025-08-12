"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ImageUploader } from "@/components/image-uploader";
import { intelligentOverlay } from "@/ai/flows/intelligent-overlay";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Shirt, Wand2 } from "lucide-react";

export default function Home() {
  const [clothingImage, setClothingImage] = useState<string | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTryOn = async () => {
    if (!clothingImage || !userImage) {
      toast({
        variant: "destructive",
        title: "Missing Images",
        description: "Please upload both a clothing item and a user image.",
      });
      return;
    }

    setIsLoading(true);
    setResultImage(null);

    try {
      const result = await intelligentOverlay({
        clothingItemDataUri: clothingImage,
        userDataUri: userImage,
      });
      console.log("AI Result:", result);
      
      if (result.overlayedImage && result.overlayedImage.startsWith('data:image')) {
        setResultImage(result.overlayedImage);
      } else {
        throw new Error("Invalid image format received from AI.");
      }
    } catch (error) {
      console.error("Overlay failed:", error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description:
          "Failed to generate the virtual try-on. The AI might be busy or returned an invalid response. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-background text-foreground p-4 sm:p-8">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-6xl font-bold font-headline text-primary mb-2">
          Virtual Tailor
        </h1>
        <p className="text-md sm:text-lg text-muted-foreground font-body max-w-2xl">
          Upload a clothing item and your photo to see how it fits. Our AI will
          magically dress you.
        </p>
      </div>

      <div className="w-full max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <ImageUploader
            id="clothing-upload"
            title="1. Upload Clothing"
            description="A PNG with a transparent background works best for a clean overlay."
            imagePreview={clothingImage}
            onImageUpload={setClothingImage}
            onImageRemove={() => setClothingImage(null)}
          />
          <ImageUploader
            id="user-upload"
            title="2. Upload Your Photo"
            description="For best results, use a clear, front-facing photo of yourself."
            imagePreview={userImage}
            onImageUpload={setUserImage}
            onImageRemove={() => setUserImage(null)}
          />
        </div>

        <div className="flex justify-center mb-8 sm:mb-12">
          <Button
            size="lg"
            onClick={handleTryOn}
            disabled={!clothingImage || !userImage || isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-5 w-5" />
            )}
            {isLoading ? "Styling Your Look..." : "Try It On"}
          </Button>
        </div>

        <div className="w-full">
          {isLoading && (
            <Card className="w-full aspect-[4/3] sm:aspect-square flex flex-col items-center justify-center animate-pulse shadow-lg">
              <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
              <p className="text-lg text-muted-foreground font-semibold">
                Stitching your look together...
              </p>
              <p className="text-sm text-muted-foreground">
                This may take a moment.
              </p>
            </Card>
          )}

          {!isLoading && resultImage && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-3xl">
                  Your Virtual Try-On
                </CardTitle>
                <CardDescription>
                  Here is your new look! You can try again with different items.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-md overflow-hidden border-2 border-primary/20">
                  <Image
                    src={resultImage}
                    alt="Virtual try-on result"
                    fill
                    className="object-contain"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {!isLoading && !resultImage && (
            <Card className="w-full aspect-[4/3] sm:aspect-square flex flex-col items-center justify-center bg-white/50 border-2 border-dashed shadow-inner">
              <Shirt className="h-20 w-20 text-muted-foreground/30" />
              <p className="mt-4 text-xl text-muted-foreground/80 font-semibold">
                Your masterpiece will appear here
              </p>
            </Card>
          )}
        </div>
      </div>
      <footer className="text-center mt-12 text-muted-foreground text-sm">
        <p>Powered by Firebase and Genkit AI</p>
      </footer>
    </main>
  );
}
