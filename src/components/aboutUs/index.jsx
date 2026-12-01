'use client';
import { useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Breadcrumb from '../common/Breadcrumb';
import WrapperComponent from '../common/WrapperComponent';
import AboutUsImage from './AboutUsImage';
import AboutUsText from './AboutUsText';
import ClientSection from './ClientSection';
import CreativeTeam from './CreativeTeam';
import OurBlog from './OurBlog';
import ReviewSection from './ReviewSection';
import MissionSection from './MissionSection';
import AboutDirectors from './AboutDirectors';
import ManufacturingPlant from './ManufacturingPlant';
import EthosSection from './EthosSection';
import AboutHeroBanner from './AboutHeroBanner';
import AboutSection from './AboutSection';
import CompanyDocuments from '@/app/(mainLayout)/company-documents/CompanyDocuments';


const AboutUsContent = () => {
  const sectionsRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });

    const container = sectionsRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return undefined;

    let rafId = null;
    const observer = new ResizeObserver(() => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        AOS.refresh();
      });
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={sectionsRef}>
      {/* <AboutHeroBanner /> */}
      {/* <AboutSection /> */}

      {/* <Breadcrumb title={'AboutUs'} subNavigation={[{ name: 'AboutUs' }]} /> */}
      {/* <WrapperComponent
        classes={{
          sectionClass: 'fresh-vegetable-section section-lg-space',
          row: 'gx-xl-5 gy-xl-0 g-3 ratio_148_1',
        }}
        customCol
      >
        <AboutUsImage />
        <AboutUsText />
      </WrapperComponent> */}
      {/* <ClientSection /> */}
      {/* <CreativeTeam /> */}

      <div data-aos="fade-up">
        <AboutDirectors />
      </div>
      <div data-aos="fade-up">
        <CompanyDocuments />
      </div>

      {/* <ReviewSection />
      <OurBlog /> */}
    </div>
  );
};

export default AboutUsContent;
