import type { Metadata } from 'next';
import AboutPageView from '@/components/AboutPageView';

export const metadata: Metadata = {
  title: 'About Me — Arjun Aadhith',
  description:
    'Learn more about Arjun Aadhith — multi-disciplinary Creative Designer from Chennai, experience across 7 internships including ZOHO Corporation, education, skills, and hobbies.',
};

export default function AboutPage() {
  return <AboutPageView />;
}
