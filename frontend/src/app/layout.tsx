import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Houtly', description: 'Shop accessories and discover products with Houtly.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
