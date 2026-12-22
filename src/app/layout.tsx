import type { Metadata, Viewport } from 'next';
import { Jost } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

const jost = Jost({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jost',
});

export const metadata: Metadata = {
  title: 'ChromaScroll',
  description: 'Demo scrolling feed of image, text, and sound, built on sample data.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
