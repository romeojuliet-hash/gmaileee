import React from 'react';
import { Menu, Search, HelpCircle, Settings, Grid3x3 } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, searchQuery, onSearchChange }) => {
  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center px-4 gap-4">
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-gray-100 rounded-full transition-colors lg:hidden"
        aria-label="Toggle menu"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      <div className="flex items-center gap-2">
        <img
          src="https://www.google.com/gmail/about/static-2.0/images/logo-gmail.png"
          alt="Gmail"
          className="h-10 hidden sm:block"
        />
        <span className="text-xl font-normal text-gray-700 hidden md:block">Gmail</span>
      </div>

      <div className="flex-1 max-w-3xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search mail"
            className="w-full pl-12 pr-4 py-3 bg-gray-100 hover:bg-gray-200 focus:bg-white focus:shadow-md rounded-full outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block" aria-label="Help">
          <HelpCircle className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block" aria-label="Settings">
          <Settings className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block" aria-label="Google apps">
          <Grid3x3 className="w-5 h-5 text-gray-700" />
        </button>
        <button className="ml-2" aria-label="Account">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm">
            U
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
