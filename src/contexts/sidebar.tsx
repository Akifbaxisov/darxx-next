
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface ISidebarContextType {
  isSidebarOpen: boolean;
  showSidebar: (e?: React.MouseEvent) => void;
  closeSidebar: () => void;
}

const SidebarContext = createContext<ISidebarContextType | undefined>(undefined);


interface SidebarProviderProps {
  children: ReactNode;
}

export const SidebarProvider = ({ children }: SidebarProviderProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isClient = typeof window !== 'undefined';

  const showSidebar = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    if (!isClient) return;

    const handleWindowClick = () => {
      closeSidebar();
    };

    window.addEventListener('click', handleWindowClick);
    return () => {
      window.removeEventListener('click', handleWindowClick);
    };
  }, [isClient]);

  return (
    <SidebarContext.Provider value={{ isSidebarOpen, showSidebar, closeSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

// Hook
export const useSidebarContext = (): ISidebarContextType => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebarContext must be used within a SidebarProvider');
  }
  return context;
};
