/**
 * @fileoverview This file initializes and configures the core Genkit AI instance.
 * It sets up the necessary plugins (like Google AI) and defines a default
 * model that can be used across the application. This centralized setup
* allows for consistent AI model usage and easy configuration changes.
 */
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    // Enables the use of Google's Generative AI models (e.g., Gemini).
    googleAI()
  ],
  // Sets a default model to be used when no specific model is requested.
  model: 'googleai/gemini-2.0-flash',
});
