import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Autonomous AI Web IDE',
  description: 'Browser-based coding IDE with autonomous AI agents'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
