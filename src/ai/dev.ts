/**
 * @fileoverview This is the entry point for running Genkit in development mode.
 * It imports and registers all the AI flows that should be available
 * when the Genkit developer UI is started. It also loads environment
 * variables from a .env file.
 */
import { config } from 'dotenv';
config();

import '@/ai/flows/intelligent-overlay.ts';
