import Link from 'next/link';
import GraphicDesignHero from '@/components/GraphicDesignHero/GraphicDesignHero';
import WhyItMattersApps from '@/components/WhyItMattersApps/WhyItMattersApps';
import HowItWorksApps from '@/components/HowItWorksApps/HowItWorksApps';
import MyWorkApps, { type WorkCardItem } from '@/components/MyWorkApps/MyWorkApps';
import DigitalExperienceApps from '@/components/DigitalExperienceApps/DigitalExperienceApps';
import LogoSlider from '@/components/LogoSlider';
import ClientFeedbackApps from '@/components/ClientFeedbackApps/ClientFeedbackApps';

export const metadata = {
  title: 'UI/UX Design | Aashidesignz',
  description:
    'Designing experiences that make sense. Apps and websites built around people.',
};

const UIUX_WORK_CARDS: WorkCardItem[] = [
  {
    id: 'work-1',
    src: '/video/formie%20video.mp4',
    alt: 'Formie app design showcase video',
    href: '/casestudy/synctrip',
  },
  {
    id: 'work-3',
    src: '/video/synctrip.mp4',
    alt: 'Synctrip product design showcase video',
    href: undefined,
  },
];

export default function UiUxDesign() {
  return (
    <>
      <GraphicDesignHero />
      <WhyItMattersApps />
      <HowItWorksApps />
      <MyWorkApps cards={UIUX_WORK_CARDS} />
      <DigitalExperienceApps />
      <div className="apps-brands-strip">
        <LogoSlider />
      </div>
      <ClientFeedbackApps />

      <div className="container4 container">
        <div className="banner">
          <div className="bannerText">
            <h1>The Essence of UI/UX Design</h1>
            <p>
              UI/UX design is about creating digital products that look good and feel
              easy to use. UI focuses on visuals, while UX ensures the experience is
              smooth, intuitive, and satisfying for the user.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
