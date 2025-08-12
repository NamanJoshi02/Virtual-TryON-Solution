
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

/**
 * @fileoverview This is the main home page of the Virtual Tailor application.
 * It serves as the primary user interface where users can upload images,
 * trigger the AI-powered virtual try-on, and view the result.
 *
 * It is a Next.js Client Component, indicated by the "use client" directive,
 * which allows it to use React hooks for state management and interactivity.
 */
export default function Home() {
  /**
   * State hook for storing the clothing item image as a Base64 data URI.
   * `null` when no image is uploaded.
   * @type {[string | null, React.Dispatch<React.SetStateAction<string | null>>]}
   */
  const [clothingImage, setClothingImage] = useState<string | null>(null);

  /**
   * State hook for storing the user's photo as a Base64 data URI.
   * `null` when no image is uploaded.
   * @type {[string | null, React.Dispatch<React.SetStateAction<string | null>>]}
   */
  const [userImage, setUserImage] = useState<string | null>(null);

  /**
   * State hook for storing the resulting image from the AI as a Base64 data URI.
   * `null` until a successful try-on is completed.
   * @type {[string | null, React.Dispatch<React.SetStateAction<string | null>>]}
   */
  const [resultImage, setResultImage] = useState<string | null>(null);

  /**
   * State hook to manage the loading state during the AI processing.
   * This is used to disable buttons and show loading indicators.
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Custom hook to access the toast notification system for showing alerts.
   */
  const { toast } = useToast();

  /**
   * Handles the 'Try It On' button click. This asynchronous function orchestrates
   * the entire virtual try-on process.
   */
  const handleTryOn = async () => {
    // 1. Validate that both images have been uploaded.
    if (!clothingImage || !userImage) {
      toast({
        variant: "destructive",
        title: "Missing Images",
        description: "Please upload both a clothing item and a user image.",
      });
      return;
    }

    // 2. Set the application to a loading state.
    setIsLoading(true);
    setResultImage(null);

    try {
      // 3. Call the server-side AI flow with the image data.
      const result = await intelligentOverlay({
        clothingItemDataUri: clothingImage,
        userDataUri: userImage,
      });
      console.log("AI Result:", result);
      
      // 4. Validate the response from the AI.
      if (result.overlayedImage && result.overlayedImage.startsWith('data:image')) {
        setResultImage(result.overlayedImage);
      } else {
        // This handles cases where the AI returns a non-image response.
        throw new Error("Invalid image format received from AI.");
      }
    } catch (error) {
      // 5. Handle any errors during the process.
      console.error("Overlay failed:", error);
      let description = "Failed to generate the virtual try-on. The AI returned an invalid response. Please try again.";
      // Check for a specific "overloaded" or "503" error from the AI service.
      if (error instanceof Error && (error.message.includes('overloaded') || error.message.includes('503'))) {
        description = "Our virtual stylist is very popular right now! The service is temporarily busy. Please try again in a moment.";
      }
      
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: description,
      });
    } finally {
      // 6. Reset the loading state regardless of success or failure.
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
          {/* Reusable component for uploading the clothing item */}
          <ImageUploader
            id="clothing-upload"
            title="1. Upload Clothing"
            description="A PNG with a transparent background works best for a clean overlay."
            imagePreview={clothingImage}
            onImageUpload={setClothingImage}
            onImageRemove={() => setClothingImage(null)}
          />
          {/* Reusable component for uploading the user's photo */}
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
          {/* Conditional rendering for the loading state */}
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

          {/* Conditional rendering for a successful result */}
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

          {/* Conditional rendering for the initial/empty state */}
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
