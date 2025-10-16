import React from 'react';
import { View, ViewType } from '../types';

interface FilterBarProps {
  views: View[];
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  isSearching: boolean;
}

const FilterBar: React.FC<FilterBarProps> = ({ views, activeView, onViewChange, isSearching }) => {
  return (
    <nav className="container mx-auto px-4 pt-4 mb-6">
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => onViewChange(view.id)}
            disabled={isSearching}
            className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeView === view.id && !isSearching
                ? 'bg-cyan-500 text-white shadow-md'
                : 'bg-gray-700/60 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default FilterBar;
