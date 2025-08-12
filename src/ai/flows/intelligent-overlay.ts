'use server';
/**
 * @fileOverview An AI-powered tool for intelligently overlaying a clothing item onto a user's image.
 *
 * - intelligentOverlay - A function that handles the image overlay process.
 * - IntelligentOverlayInput - The input type for the intelligentOverlay function.
 * - IntelligentOverlayOutput - The return type for the intelligentOverlay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentOverlayInputSchema = z.object({
  clothingItemDataUri: z
    .string()
    .describe(
      "A clothing item image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userDataUri: z
    .string()
    .describe(
      "A user image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IntelligentOverlayInput = z.infer<typeof IntelligentOverlayInputSchema>;

const IntelligentOverlayOutputSchema = z.object({
  overlayedImage: z.string().describe('The overlayed image as a data URI.'),
});
export type IntelligentOverlayOutput = z.infer<typeof IntelligentOverlayOutputSchema>;

export async function intelligentOverlay(input: IntelligentOverlayInput): Promise<IntelligentOverlayOutput> {
  return intelligentOverlayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentOverlayPrompt',
  input: {schema: IntelligentOverlayInputSchema},
  output: {schema: IntelligentOverlayOutputSchema},
  prompt: `Using the user's image and the clothing item image, generate a new image that realistically shows the user wearing the clothing item.

  Clothing Item Image: {{media url=clothingItemDataUri}}
  User Image: {{media url=userDataUri}}`,
  config: {
    model: 'googleai/gemini-2.0-flash-preview-image-generation',
    responseModalities: ['IMAGE'],
  },
});

const intelligentOverlayFlow = ai.defineFlow(
  {
    name: 'intelligentOverlayFlow',
    inputSchema: IntelligentOverlayInputSchema,
    outputSchema: IntelligentOverlayOutputSchema,
  },
  async input => {
    const {media} = await ai.generate(prompt.getGenerateOptions(input));
    if (!media.url) {
      throw new Error('Image generation failed.');
    }
    return {
      overlayedImage: media.url,
    };
  }
);
