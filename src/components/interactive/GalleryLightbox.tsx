import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '../../types/event';

interface GalleryLightboxProps {
  images: GalleryImage[];
}

const ROTATIONS = [-3, -2, -1, 0, 1, 2, 3];

function getRotation(index: number): number {
  return ROTATIONS[index % ROTATIONS.length];
}

export default function GalleryLightbox({ images }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const isOpen = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev !== null ? (prev + 1) % images.length : null));
    setIsLoading(true);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
    setIsLoading(true);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, close, goNext, goPrev]);

  const openImage = (index: number) => {
    setActiveIndex(index);
    setIsLoading(true);
  };

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {images.map((image, index) => (
          <button
            key={image.src}
            onClick={() => openImage(index)}
            className="gallery-photo relative overflow-hidden rounded-sm shadow-md cursor-pointer aspect-square group"
            style={{ transform: `rotate(${getRotation(index)}deg)` }}
            aria-label={`Ver ${image.alt}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          </button>
        ))}
      </div>

      {/* Lightbox Overlay */}
      <div
        className={`lightbox-overlay ${isOpen ? 'active' : ''}`}
        onClick={close}
        role="dialog"
        aria-modal="true"
        aria-label="Visor de fotos"
      >
        {isOpen && activeIndex !== null && (
          <>
            {/* Close button */}
            <button
              onClick={close}
              className="absolute top-4 right-4 z-10 text-white/80 hover:text-white transition-colors"
              aria-label="Cerrar"
            >
              <X size={32} />
            </button>

            {/* Prev button */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={40} />
            </button>

            {/* Image */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                onLoad={() => setIsLoading(false)}
                className="max-w-[90vw] max-h-[85vh] object-contain rounded"
              />
            </div>

            {/* Next button */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/80 hover:text-white transition-colors"
              aria-label="Foto siguiente"
            >
              <ChevronRight size={40} />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 font-display text-sm tracking-widest">
              {activeIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>
    </>
  );
}
