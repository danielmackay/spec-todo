import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Spec Todo - Modern Task Manager',
  description:
    'A clean and efficient todo task manager with priority-based organization',
  keywords: ['todo', 'task manager', 'productivity', 'organize'],
  authors: [{ name: 'Spec Todo' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#9333ea',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
