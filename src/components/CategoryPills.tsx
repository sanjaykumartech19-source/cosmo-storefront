import React from 'react';
import { CATEGORIES } from '../data/store';

interface CategoryPillsProps {
  activeSlug: string;
  onSelect: (slug: string) => void;
  className?: string;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  activeSlug,
  onSelect,
  className = '',
}) => {
  return (
    <nav aria-label="Categories" className={className}>
      <div className="flex items-center overflow-x-auto no-scrollbar space-x-2 scroll-smooth">
        {CATEGORIES.map((category) => {
          const isActive = category.slug === activeSlug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => onSelect(category.slug)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm border transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-green-100 text-green-800 border-green-300 font-medium'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
