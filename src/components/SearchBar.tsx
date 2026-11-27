import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Search, X } from 'lucide-react';
import {
  formatCurrency,
  getCategoryLabel,
  Product,
  PRODUCTS,
} from '../data/store';

interface SearchBarProps {
  onSelectProduct: (product: Product) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectProduct,
  className = 'w-72',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim().toLowerCase();

  useEffect(() => {
    if (!trimmed) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      setIsSearching(false);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [trimmed]);

  const results = useMemo(() => {
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        getCategoryLabel(p.categorySlug).toLowerCase().includes(trimmed) ||
        p.ingredients.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmed]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (product: Product) => {
    setIsOpen(false);
    setQuery('');
    onSelectProduct(product);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen && trimmed.length > 0}
          aria-label="Search products"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          className="w-full pl-9 pr-9 py-2 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded-full focus:outline-none focus:border-[#dc1d60] transition-colors"
        />
        {query && (
          <div className="absolute right-3 flex items-center gap-1">
            {isSearching && (
              <Loader2 className="w-3.5 h-3.5 text-gray-400 animate-spin" />
            )}
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className="text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {isOpen && trimmed.length > 0 && (
        <div
          role="listbox"
          className="absolute left-0 right-0 sm:min-w-[340px] mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-80 overflow-y-auto"
        >
          {isSearching ? (
            <div className="px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
              <span>Searching…</span>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-4 text-sm text-gray-500 text-center">
              No products matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((product, index) => (
              <button
                key={product.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => handleSelect(product)}
                className={`w-full text-left px-3 py-2.5 flex items-center gap-3 transition-colors cursor-pointer border-b border-gray-100 last:border-b-0 ${
                  index === activeIndex ? 'bg-gray-100' : 'hover:bg-gray-50'
                }`}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-11 h-11 rounded-md object-cover shrink-0 bg-gray-100 border border-gray-200"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {getCategoryLabel(product.categorySlug)}
                  </p>
                  <p className="text-xs font-semibold text-gray-800 mt-0.5">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
