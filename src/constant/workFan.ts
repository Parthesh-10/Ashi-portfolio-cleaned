export interface WorkFanCard {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly href: string;
  readonly external?: boolean;
}

export const WORK_FAN_CARDS: readonly WorkFanCard[] = [
  {
    id: 'heart-watercolor',
    src: '/Judge by clients/1.jpg',
    alt: 'Watercolor anatomical heart illustration',
    href: '/casestudy/designer-to-god',
  },
  {
    id: 'wellness-app',
    src: '/Judge by clients/2.jpg',
    alt: 'Mobile wellness and daily nutrition tracking app UI',
    href: '/service/uiuxdesign',
  },
  {
    id: 'blue-blazer-portrait',
    src: '/Judge by clients/5.jpg',
    alt: 'Editorial portrait of a man in a blue blazer',
    href: '/service/edits',
  },
  {
    id: 'food-poster',
    src: '/Judge by clients/4.jpg',
    alt: 'Cajun Chilean sea bass recipe poster titled we are all about this bass',
    href: '/service/edits',
  },
  {
    id: 'synctrip-visual',
    src: '/Judge by clients/3.jpg',
    alt: 'Synctrip travel planning mobile app showcase',
    href: 'https://synctrip.in/',
    external: true,
  },
] as const;
