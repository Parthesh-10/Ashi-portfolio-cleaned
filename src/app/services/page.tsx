import BrandDesignHero from '@/components/BrandDesignHero/BrandDesignHero';
import HowWeDo from '@/components/HowWeDo/HowWeDo';
import ServiceOutcomes from '@/components/ServiceOutcomes/ServiceOutcomes';
import FindYourFit from '@/components/FindYourFit/FindYourFit';

export const metadata = {
  title: 'Services | Aashidesignz',
  description:
    'From branding and UI/UX to digital marketing and video editing, explore our full range of design and creative services.',
};

export default function ServicesPage() {
  return (
    <div className="service-page-layout">
      <BrandDesignHero />
      <HowWeDo />
      <ServiceOutcomes />
      <FindYourFit />
    </div>
  );
}
