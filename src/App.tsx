/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import RABCalculator from './components/RABCalculator';
import SurveyWizard from './components/SurveyWizard';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  
  // States to pass prefilled options from RAB Calculator or Service card details directly to the Survey Wizard
  const [prefilledSurvey, setPrefilledSurvey] = useState({
    type: '',
    area: '',
    budget: '',
  });

  // Scroll handler to track active section for Navbar links (Scroll Spy)
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'portfolio', 'rab-calculator', 'survey-section', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to a specific section by its DOM ID
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Callback when a user clicks "Lanjut Survey" on the RAB Calculator
  const handleRABProceed = (projectType: string, areaSize: string, budgetRange: string) => {
    setPrefilledSurvey({
      type: projectType,
      area: areaSize,
      budget: budgetRange,
    });
    // Scroll down to survey wizard
    setTimeout(() => {
      scrollToSection('survey-section');
    }, 100);
  };

  // Callback when a user selects a specific service card detailed CTA
  const handleServiceSelect = (serviceName: string) => {
    setPrefilledSurvey({
      type: serviceName,
      area: '',
      budget: '',
    });
    // Scroll down to survey wizard
    setTimeout(() => {
      scrollToSection('survey-section');
    }, 100);
  };

  return (
    <div id="pws-main-app" className="flex flex-col min-h-screen">
      {/* Header & Navbar navigation */}
      <Navbar onScrollToSection={scrollToSection} activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero onScrollToSection={scrollToSection} />

        {/* About Us & Key Selling Points Section */}
        <About />

        {/* 12 Key Services Section */}
        <Services onSelectService={handleServiceSelect} />

        {/* Portfolio Gallery of realistic Indonesian projects */}
        <Portfolio onSelectService={handleServiceSelect} />

        {/* 7-Step Workflow Timeline Section */}
        <Process />

        {/* Interactive RAB Budget Calculator */}
        <RABCalculator onProceedToSurvey={handleRABProceed} />

        {/* Mandatory step-by-step Survey Lead Wizard before WhatsApp */}
        <SurveyWizard
          prefilledType={prefilledSurvey.type}
          prefilledArea={prefilledSurvey.area}
          prefilledBudget={prefilledSurvey.budget}
        />

        {/* Realistic Indonesian Testimonials */}
        <Testimonials />

        {/* FAQs Accordion */}
        <FAQ />
      </main>

      {/* Contact information, Areas covered & Footer */}
      <Footer onScrollToSection={scrollToSection} />
    </div>
  );
}
