import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { PageType } from '../../App';

interface LayoutProps {
  children: ReactNode;
  activePage: PageType;
  onNavigate: (page: PageType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar activePage={activePage} onNavigate={onNavigate} />
      <main className="flex-1 w-full flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;