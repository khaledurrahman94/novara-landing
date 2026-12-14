import type { Cta, Shot } from './types';
import { ONBOARDING_HREF } from '../home';

export const DEMO_HREF = '/contact/';

export const featureCopy = {
  step: 'Step',
  sectionIds: {
    how: 'how-it-works',
    why: 'why-novara',
    faq: 'faq',
    close: 'book-demo',
  },
};

export const featureShot = (slug: string, name: string, alt: string, width: number, height: number, ext: 'webp' | 'png' = 'webp'): Shot => ({
  src: `/features/${slug}/${name}.${ext}`,
  alt,
  width,
  height,
});

export const demoAndExplore = (): Cta[] => [
  { label: 'Book a Demo', href: DEMO_HREF },
  { label: 'Explore Features', href: ONBOARDING_HREF, variant: 'secondary' },
];
