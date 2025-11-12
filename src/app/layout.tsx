import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Dubai Gold District - Revitalized',
  description: 'Experience the pinnacle of luxury and craftsmanship at the Dubai Gold District. Explore bespoke jewellery, exclusive gold collections, and world-class dining and hospitality.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("font-sans antialiased text-foreground", inter.variable)}>
        <div className="ornament-before" />
        {children}
        <Toaster />
        <div className="ornament-after" />
      </body>
    </html>
  );
}
