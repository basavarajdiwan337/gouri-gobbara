import type { Metadata } from 'next';
import { AboutFounderClient } from '@/components/AboutFounderClient';

export const metadata: Metadata = {
  title: 'About Gourishankar Karoshi | Toxin-Free Farming Innovator',
  description:
    'Discover how agricultural engineer Gourishankar Karoshi transitioned from global biological engineering to building a sustainable, 100% chemical-free integrated farm in Dharwad.',
  keywords: [
    'Gourishankar Karoshi',
    'Gouri Gobbara founder',
    'agricultural engineer Dharwad',
    'NCSU agricultural engineering',
    'integrated farming Karnataka',
    'toxin free farming Dharwad',
    'organic farming innovator',
    'Managundi integrated farm',
  ],
  openGraph: {
    title: 'About Gourishankar Karoshi | Toxin-Free Farming Innovator',
    description:
      'From global biological engineering to building a sustainable, 100% chemical-free integrated farm in Dharwad.',
    images: [
      {
        url: '/images/goutishankar-photo.png',
        width: 800,
        height: 1000,
        alt: 'Gourishankar Karoshi - Agricultural Engineer & Founder',
      },
    ],
  },
};

export default function AboutPage() {
  return <AboutFounderClient />;
}
