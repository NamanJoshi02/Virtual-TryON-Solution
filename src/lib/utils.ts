/**
 * @fileoverview A collection of utility functions for the application.
 */
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * A utility function to conditionally join class names together, while also
 * intelligently merging Tailwind CSS classes to avoid style conflicts.
 *
 * For example, `cn("p-2", "p-4")` would result in `"p-4"`, and
 * `cn("bg-red-500", { "text-white": true })` would result in `"bg-red-500 text-white"`.
 *
 * @param {...ClassValue} inputs - A list of class names or objects with class names as keys.
 * @returns {string} The merged and optimized class name string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
