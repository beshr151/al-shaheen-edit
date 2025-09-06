
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactInfo from '@/components/ContactInfo';
import FloatingContactButton from '@/components/FloatingContactButton';
import FloatingBurgerMenu from '@/components/FloatingBurgerMenu';
import BackgroundVideo from '@/components/BackgroundVideo';

type PageLayoutProps = {
  children: React.ReactNode;
  showContact?: boolean;
};

const PageLayout = ({ children, showContact = true }: PageLayoutProps) => {
  const location = useLocation();

  // Effect to scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen bg-transparent w-full max-w-[100vw] overflow-x-hidden">
      <BackgroundVideo />
      <div className="relative z-10">
        <Navbar />
        {children}
        {showContact && <ContactInfo />}
        <Footer />
        {showContact && <FloatingContactButton />}
        <FloatingBurgerMenu />
      </div>
    </div>
  );
};

export default PageLayout;
