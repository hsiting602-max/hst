import React from 'react';
import { Compass, UserCog } from 'lucide-react';

interface HeaderProps {
  onAdminClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAdminClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-2 cursor-pointer group">
            <div className="bg-amber-400 p-1.5 rounded-lg group-hover:bg-amber-500 transition-colors">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-amber-950 tracking-wide">
              TravelCompass
            </span>
          </div>

          {/* Nav Actions */}
          <nav className="flex items-center space-x-4">
             <button 
              onClick={onAdminClick}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-white/40 hover:bg-white/60 text-amber-900 transition-all duration-200 border border-transparent hover:border-amber-200"
            >
              <UserCog className="w-4 h-4" />
              <span className="text-sm font-medium">管理后台</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;