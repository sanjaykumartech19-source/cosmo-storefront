import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatCurrency,
  Product,
  STORE_CONFIG,
} from '../data/store';
import { WhatsAppIcon } from './Icons';

interface ProductDetailProps {
  product: Product;
  variant: 'desktop' | 'mobile';
  onGoHome: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  variant,
  onGoHome,
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const images = product.images;

  const whatsappHref = buildWhatsAppUrl(
    `Hi ${STORE_CONFIG.name}, I want to place an order for:\n*${product.name}*\nPrice: ${formatCurrency(product.price)}`
  );

  const prevImage = () =>
    setActiveImage((i) => (i - 1 + images.length) % images.length);
  const nextImage = () => setActiveImage((i) => (i + 1) % images.length);

  const isDesktop = variant === 'desktop';

  return (
    <div className={isDesktop ? 'px-[100px] py-8 bg-white' : 'p-4 pb-24 bg-white'}>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-sm text-gray-500 mb-6"
      >
        <button
          type="button"
          onClick={onGoHome}
          className="hover:text-gray-800 transition-colors cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">&gt;</span>
        <span className="text-gray-700 font-medium truncate">{product.name}</span>
      </nav>

      <div
        className={
          isDesktop
            ? 'grid grid-cols-12 gap-10 items-start'
            : 'flex flex-col gap-6'
        }
      >
        {/* Left Image Gallery */}
        <div
          className={
            isDesktop ? 'col-span-6 flex gap-4 items-start' : 'flex flex-col gap-3'
          }
        >
          {isDesktop && (
            <div className="flex flex-col gap-2.5 w-20 shrink-0">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors cursor-pointer ${
                    idx === activeImage
                      ? 'border-gray-700'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="flex-1">
            <div className="relative aspect-square w-full rounded-md overflow-hidden bg-gray-100 border border-gray-200">
              {product.discountPercent && (
                <span className="absolute top-3 left-3 z-10 bg-rose-600 text-white text-xs font-bold uppercase px-2.5 py-1 rounded-md">
                  {product.discountPercent}% OFF
                </span>
              )}
              <img
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="flex items-center justify-center gap-3 mt-3">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={prevImage}
                  className="p-1 text-gray-500 hover:text-gray-800 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`View image ${idx + 1}`}
                      onClick={() => setActiveImage(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeImage
                          ? 'w-6 bg-gray-500'
                          : 'w-2 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={nextImage}
                  className="p-1 text-gray-500 hover:text-gray-800 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Info Column */}
        <div className={isDesktop ? 'col-span-6' : ''}>
          <h2
            className={`font-bold text-gray-800 pb-3 border-b border-gray-200 ${
              isDesktop ? 'text-2xl' : 'text-xl'
            }`}
          >
            {product.name}
          </h2>

          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(product.price)}
            </span>
            {product.mrp && (
              <span className="text-base text-gray-400 line-through">
                {formatCurrency(product.mrp)}
              </span>
            )}
            {product.discountPercent && (
              <span className="text-xs font-bold uppercase text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                Save {product.discountPercent}%
              </span>
            )}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold shadow-sm transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Place Order</span>
          </a>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-gray-700">
            <p>
              <span className="font-medium text-gray-900">🌿 Ingredients:</span>{' '}
              {product.ingredients}
            </p>
            <p>
              <span className="font-medium text-gray-900">📦 Quantity:</span>{' '}
              {product.quantity}
            </p>
            <p>
              <span className="font-medium text-gray-900">💖 Benefits:</span>{' '}
              {product.benefits}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
