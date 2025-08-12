/**
 * @fileoverview This is the root layout for the entire application.
 * It wraps every page, providing a consistent HTML structure, including
 * the `<html>` and `<body>` tags. It's used for loading global styles,
 * fonts, and providing application-wide components like the Toaster.
 */
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';

/**
 * Metadata for the application, used for SEO and browser tab information.
 */
export const metadata: Metadata = {
  title: 'Virtual Tailor',
  description: 'An intelligent virtual try-on experience.',
};

/**
 * The root layout component.
 * @param {object} props - The properties for the component.
 * @param {React.ReactNode} props.children - The child components to be rendered within this layout (i.e., the page content).
 * @returns {JSX.Element} The rendered root layout.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Load the custom fonts used in the application */}
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {/* The 'children' prop will be replaced by the active page's content */}
        {children}
        {/* The Toaster component is included here to be available on all pages for notifications */}
        <Toaster />
      </body>
    </html>
  );
}
