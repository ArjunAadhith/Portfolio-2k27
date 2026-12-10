import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PageTransitionProvider } from '@/components/PageTransition';
import { AudioProvider } from '@/components/AudioProvider';

export const metadata: Metadata = {
  title: 'Arjun Aadhith',
  description:
    'Portfolio of Arjun Aadhith — Creative Designer from Chennai specializing in UI/UX design, digital products, interfaces, illustration, and visual systems.',
  icons: {
    icon: '/media/about/logo.webp',
  },
  openGraph: {
    title: 'Arjun Aadhith',
    description:
      'Selected digital products, UX case studies, design explorations, and visual experiments by Arjun Aadhith.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#020408',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AudioProvider>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
