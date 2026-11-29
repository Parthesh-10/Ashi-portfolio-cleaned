import type { Metadata } from 'next';
import DotVisibleCaseStudy from '@/components/DotVisibleCaseStudy';

export const metadata: Metadata = {
  title: 'Dot Visible | Case Study | Aashidesignz',
  description:
    'How a full stop became a brand, and how that brand packed its bags and moved from offline to online.',
};

export default function DotVisiblePage() {
  return <DotVisibleCaseStudy />;
}
