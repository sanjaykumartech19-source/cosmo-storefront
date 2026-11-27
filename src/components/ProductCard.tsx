import React, { useState } from 'react';
import { buildWhatsAppUrl, formatCurrency, Product, STORE_CONFIG } from '../data/store';
import { WhatsAppIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  variant: 'desktop' | 'mobile';
  onOpenProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant,
  onOpenProduct,
}) => {
  const [loaded, setLoaded] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hi ${STORE_CONFIG.name}, I would like to order: ${product.name} (${formatCurrency(product.price)})`
  );

  const isDesktop = variant === 'desktop';

  return (
    <article className="flex flex-col bg-white group">
      <button
        type="button"
        onClick={() => onOpenProduct(product)}
        className={`relative w-full overflow-hidden bg-gray-100 cursor-pointer text-left ${
          isDesktop ? 'h-[260px] rounded-md' : 'aspect-square rounded-sm'
        }`}
      >
        {product.discountPercent && (
          <span
            className={`absolute top-2 left-2 z-10 bg-rose-600 text-white font-bold uppercase rounded-md px-2 py-0.5 tracking-wide ${
              isDesktop ? 'text-[11px]' : 'text-[10px]'
            }`}
          >
            {product.discountPercent}% OFF
          </span>
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.03] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </button>

      <button
        type="button"
        onClick={() => onOpenProduct(product)}
        className="text-left mt-2.5 cursor-pointer"
      >
        <h3
          className={`font-medium leading-tight text-gray-700 line-clamp-1 group-hover:text-gray-900 ${
            isDesktop ? 'text-[18px]' : 'text-sm'
          }`}
        >
          {product.name}
        </h3>
      </button>

      <div className="flex items-baseline gap-2 mt-1">
        <span
          className={`font-semibold text-gray-800 ${
            isDesktop ? 'text-lg' : 'text-base'
          }`}
        >
          {formatCurrency(product.price)}
        </span>
        {product.mrp && (
          <span className="text-sm text-gray-400 line-through">
            {formatCurrency(product.mrp)}
          </span>
        )}
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        style={{ fontSize: '13px' }}
        className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-sm border border-green-600 text-green-600 font-bold hover:bg-green-50 transition-colors"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>Order Now</span>
      </a>
    </article>
  );
};
