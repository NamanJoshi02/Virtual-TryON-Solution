/**
 * @fileOverview This file defines the core server-side AI logic for the
 * Virtual Tailor application. It uses Genkit to create a "flow" that
 * takes a clothing item and a user's photo, and uses a generative AI
 * model to create a new image of the user wearing the clothing.
 *
 * It specifies the expected input and output schemas for data validation
 * and provides a clear, isolated function for the AI task.
 */
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Defines the schema for the input of the intelligent overlay flow.
 * Zod is used for runtime validation to ensure the inputs are strings
 * and to provide descriptions for developer tools.
 */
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

/**
 * Defines the schema for the output of the intelligent overlay flow.
 * Ensures the output is a single string containing the new image data URI.
 */
const IntelligentOverlayOutputSchema = z.object({
  overlayedImage: z.string().describe('The overlayed image as a data URI.'),
});
export type IntelligentOverlayOutput = z.infer<typeof IntelligentOverlayOutputSchema>;

/**
 * An exported async function that serves as the entry point for the AI flow.
 * Client components will call this function to start the process.
 * @param {IntelligentOverlayInput} input The user and clothing image data.
 * @returns {Promise<IntelligentOverlayOutput>} A promise that resolves with the generated image data.
 */
export async function intelligentOverlay(input: IntelligentOverlayInput): Promise<IntelligentOverlayOutput> {
  return intelligentOverlayFlow(input);
}

/**
 * The main Genkit flow definition.
 * This flow is responsible for calling the generative AI model.
 */
const intelligentOverlayFlow = ai.defineFlow(
  {
    name: 'intelligentOverlayFlow',
    inputSchema: IntelligentOverlayInputSchema,
    outputSchema: IntelligentOverlayOutputSchema,
  },
  async input => {
    // Call the AI model using ai.generate().
    const {media} = await ai.generate({
      // Specify the experimental image generation model.
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      // The prompt is an array of parts: a text instruction and the two images.
      prompt: [
        {text: `Using the user's image and the clothing item image, generate a new image that realistically shows the user wearing the clothing item. IMPORTANT: Do not change the user's hairstyle, pose, or the background. The only change should be the clothing on the user.`},
        {media: {url: input.clothingItemDataUri}},
        {media: {url: input.userDataUri}},
      ],
      // This specific model requires the response to include both TEXT and IMAGE modalities.
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    
    // Validate that the model returned a media object with a URL.
    if (!media || !media.url) {
      throw new Error('Image generation failed.');
    }

    // Return the result in the expected output format.
    return {
      overlayedImage: media.url,
    };
  }
);
