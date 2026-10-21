'use client';

import React from 'react';
import Image from 'next/image';

export interface ProductImageProps {
  src?: string | null;
  alt: string;
  productName: string;
  subtitle?: string;
  categoryName?: string;
  packSize?: string;
  code?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  containerClassName?: string;
  isThumbnail?: boolean;
}

/**
 * Checks whether an image source should use the template bag mockup.
 * This triggers when no custom image is uploaded, or when set to bag.jpg / default logo.
 */
export function isBagTemplateImage(src?: string | null): boolean {
  if (!src) return true;
  const clean = src.trim().toLowerCase();
  return (
    clean === '' ||
    clean === '/images/bag.jpg' ||
    clean.includes('bag.jpg') ||
    clean === '/images/gouri-gobbara-logo.png' ||
    clean.includes('gouri-gobbara-logo.png') ||
    clean === '/images/logo.svg'
  );
}

export function ProductImage({
  src,
  alt,
  productName,
  fill = true,
  priority = false,
  sizes,
  className = 'object-cover',
  containerClassName = '',
  isThumbnail = false,
}: ProductImageProps) {
  const isTemplate = isBagTemplateImage(src);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [src]);

  // If a custom photo has been uploaded, render standard next/image
  if (!isTemplate && src && !hasError) {
    const isDynamic = src.startsWith('data:') || src.startsWith('/images/products/');
    return (
      <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
        <Image
          src={src}
          alt={alt || productName}
          fill={fill}
          priority={priority}
          sizes={sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          className={className}
          onError={() => setHasError(true)}
          unoptimized={isDynamic}
        />
      </div>
    );
  }

  // Otherwise, render the bag.jpg template with the product name positionally centered on the right-side white frame
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none bg-soil-100 ${containerClassName}`}
    >
      {/* Base Bag Mockup Image */}
      <Image
        src="/images/bag.jpg"
        alt={alt || productName}
        fill={fill}
        priority={priority}
        sizes={sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
        className={`object-cover transition-transform duration-500 ${className}`}
      />

      {/* 
        Positioned overlay on the right-side blank white frame:
        Based on bag.jpg coordinates (1024 x 765):
        Left: ~63%, Top: ~31.5%, Width: ~30.5%, Height: ~50%
        Dedicated exclusively to showing the product name centered with clean legibility.
      */}
      <div
        className="absolute pointer-events-none flex items-center justify-center text-center p-1 sm:p-2.5 z-10"
        style={{
          left: '63%',
          top: '31.5%',
          width: '30.5%',
          height: '50%',
        }}
      >
        <h4
          className={`w-full font-serif font-black text-forest-950 text-center tracking-tight text-balance leading-tight sm:leading-snug ${
            isThumbnail
              ? 'text-[7px] sm:text-[8px] line-clamp-3'
              : 'text-[10px] sm:text-xs md:text-[13px] lg:text-[14px] line-clamp-4'
          }`}
        >
          {productName}
        </h4>
      </div>
    </div>
  );
}
