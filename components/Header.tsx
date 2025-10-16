import React from 'react';
import FilmIcon from './icons/FilmIcon';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-20 p-4 shadow-lg shadow-black/20">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <FilmIcon className="w-8 h-8 text-cyan-400"/>
            <h1 className="text-2xl font-bold text-white tracking-wider">The Custom Cinema</h1>
        </div>

        <div className="relative w-full sm:w-auto">
          <input
            type="search"
            placeholder="Search movies & series..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full sm:w-64 bg-gray-700 text-white rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;