import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'bagasraja — Developer & builder',
  description:
    'A live index of public repositories from the GitHub profile bagasraja.',
  metadataBase: new URL('https://github.com/bagasraja'),
  openGraph: {
    title: 'bagasraja — Developer & builder',
    description:
      'A live index of public repositories from the GitHub profile bagasraja.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b2730',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
