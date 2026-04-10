import React from 'react';
import { Plane, Compass, Bell, Bookmark, Menu } from 'lucide-react';
import { PageType } from '../../App';

interface NavbarProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const navItems = [
    { id: 'home', label: '首页', icon: null },
    { id: 'inspire', label: '灵感地图', icon: Compass },
    { id: 'deals', label: '特价快讯', icon: Bell },
    { id: 'subscriptions', label: '我的订阅', icon: Bookmark },
  ];

  return (
    <nav className="bg-white border-b border-zinc-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-zinc-900 tracking-tight">特价机汇</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center h-full">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id as PageType)}
                  className={`relative px-3 flex items-center h-full text-sm font-medium transition-colors ${
                    isActive ? 'text-blue-600 font-bold' : 'text-zinc-500 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4 mr-1.5" />}
                  {item.label}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-md"></div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center md:hidden">
            <button className="text-zinc-500 hover:text-zinc-900 focus:outline-none p-2 rounded-md hover:bg-slate-100 transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;