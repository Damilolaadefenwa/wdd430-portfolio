import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Damilola Adefenwa | Project Portfolio',
    template: '%s | Damilola Adefenwa',
  },
  description:
    'Full-stack web development and technical design portfolio featuring Next.js, TypeScript, and PostgreSQL projects.',
  metadataBase: new URL('https://wdd430-portfolio-nu-weld.vercel.app/'), // My exact Vercel URL
  openGraph: {
    title: 'Damilola Adefenwa | Project Portfolio',
    description:
      'Explore school and open-source web development projects built with Next.js, TypeScript, and PostgreSQL.',
    siteName: 'Damilola Adefenwa Portfolio',
    type: 'website',
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-us">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-700 dark:text-gray-900" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}