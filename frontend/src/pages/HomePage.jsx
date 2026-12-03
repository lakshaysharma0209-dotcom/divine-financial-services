import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import LoanServicesSection from '../components/home/LoanServicesSection';
import LoanRecoverySection from '../components/home/LoanRecoverySection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import LoanInquirySection from '../components/home/LoanInquirySection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FaqSection from '../components/home/FaqSection';
import ContactSection from '../components/home/ContactSection';

export default function HomePage() {
  const location = useLocation();
  const [presetSelection, setPresetSelection] = useState({
    loanType: '',
    amount: '',
    tick: 0,
  });

  useEffect(() => {
    document.title = 'Divine Financial Services — Smart Financial Solutions & Loan Consultancy';
  }, []);

  useEffect(() => {
    if (location.state?.loanType || location.state?.amount) {
      setPresetSelection((prev) => ({
        loanType: location.state.loanType || '',
        amount: location.state.amount || '',
        tick: prev.tick + 1,
      }));
    }
  }, [location.state]);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.hash, location.pathname]);

  const handleSelectLoanPreset = (preset) => {
    setPresetSelection((prev) => ({
      loanType: preset,
      amount: '',
      tick: prev.tick + 1,
    }));
    const inquirySection = document.getElementById('loan-inquiry');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection onSelectLoanPreset={handleSelectLoanPreset} />
      <AboutSection />
      <LoanServicesSection onSelectLoanPreset={handleSelectLoanPreset} />
      <LoanRecoverySection onSelectLoanPreset={handleSelectLoanPreset} />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <LoanInquirySection presetSelection={presetSelection} />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
