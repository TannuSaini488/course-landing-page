import SiteLayout from './layout/SiteLayout';
import Navbar from './components/layout/Navbar';
import HeroSection from './sections/HeroSection';
import TrustStrip from './sections/TrustStrip';
import ContentSection from './sections/ContentSection';
import FacultySection from './sections/FacultySection';
import CurriculumSection from './sections/CurriculumSection';
import TimelineSection from './sections/TimelineSection';
import CareerSupportSection from './sections/CareerSupportSection';
import AiSection from './sections/AiSection';
import ComparisonSection from './sections/ComparisonSection';
import FinalCtaSection from './sections/FinalCtaSection';
import PricingSection from './sections/PricingSection';
import GuaranteeSection from './sections/GuaranteeSection';
import FAQSection from './sections/FAQSection';
import FooterSection from './sections/FooterSection';
import { useEffect } from 'react';
import Lenis from 'lenis';
import {
  audienceContent,
  benefitsContent,
  courseOverviewContent,
  curriculumContent,
  facultyContent,
  faqContent,
  footerContent,
  guaranteeContent,
  heroContent,
  navigationLinks,
  pricingContent,
  outcomesContent,
  trustContent,
  uniqueElementsContent,
} from './data/siteContent';
import {
  aiContent,
  careerFacultyContent,
  careerSupportContent,
  comparisonContent,
  detailedCurriculumContent,
  finalCtaContent,
} from './data/advancedContent';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.1,
      lerp: 0.08,
    });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <SiteLayout>
      <Navbar links={navigationLinks} />
      <main id="main-content" aria-label="Landing page shell" className="min-h-screen">
        <HeroSection content={heroContent} />
        <TrustStrip content={trustContent} />
        <ContentSection id="overview" content={courseOverviewContent} />
        <ContentSection id="benefits" content={benefitsContent} gridCols={2} />
        <ContentSection id="outcomes" content={outcomesContent} gridCols={2} />
        <ContentSection id="audience" content={audienceContent} gridCols={2} />
        <ContentSection id="unique-elements" content={uniqueElementsContent} gridCols={3} />
        <CurriculumSection content={curriculumContent} />
        <TimelineSection content={detailedCurriculumContent} />
        <FacultySection content={facultyContent} />
        <CareerSupportSection content={careerSupportContent} />
        <FacultySection content={careerFacultyContent} />
        <AiSection content={aiContent} />
        <ComparisonSection content={comparisonContent} />
        <PricingSection content={pricingContent} />
        <GuaranteeSection content={guaranteeContent} />
        <FAQSection content={faqContent} />
        <FinalCtaSection content={finalCtaContent} />
      </main>
      <FooterSection content={footerContent} />
    </SiteLayout>
  );
}
