'use client';

import ScrollToTop from '@/components/common/scrollToTop';
import { SidebarProvider } from '@/contexts/sidebar';
import AdvertUpgradeModal from '@/layout/advert-upgrade-modal';
import Footer from '@/layout/footer';
import Header from '@/layout/header';
import LoginModal from '@/layout/login-modal';
import MobileNavigation from '@/layout/mobile/navbar';
import Navbar from '@/layout/navbar';
import RegisterModal from '@/layout/register-modal';
import Sidebar from '@/layout/sidebar';
import AdvanceFilterModal from '@/components/home_components/advance-filter-modal';
import React, { ReactNode } from 'react';

interface RootProps {
  children: ReactNode;
  showFooter?: boolean;
  showHeader?: boolean;
}

const Root = ({ children, showFooter = true, showHeader = true }: RootProps) => {
  return (
    <div className="relative min-h-full pb-[90px] md:pb-0">
      <SidebarProvider>
        {showHeader && (
          <>
            <Header />
            <Navbar />
            <Sidebar />
          </>
        )}

        {children}

        {showFooter && (
          <>
            <MobileNavigation />
            <Footer />
          </>
        )}

        {/* Modals */}
        <AdvanceFilterModal />
        <LoginModal />
        <RegisterModal />
        <ScrollToTop />
        <AdvertUpgradeModal />
      </SidebarProvider>
    </div>
  );
};

export default Root;
