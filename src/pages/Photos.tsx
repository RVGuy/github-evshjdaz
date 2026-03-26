import { useState, useEffect, useCallback } from 'react';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import AISummaryBlock from '../components/AISummaryBlock';

const placeholderPhotos = [
  { id: 1, src: '/photos/rv-1.jpg', alt: 'RV transport delivery' },
  { id: 2, src: '/photos/rv-2.jpg', alt: 'Motorhome hauling service' },
  { id: 3, src: '/photos/rv-3.jpg', alt: 'Travel trailer transport' },
  { id: 4, src: '/photos/rv-4.jpg', alt: 'Fifth wheel delivery' },
  { id: 5, src: '/photos/rv-5.jpg', alt: 'Class A motorhome transport' },
  { id: 6, src: '/photos/rv-6.jpg', alt: 'Camper trailer hauling' },
  { id: 7, src: '/photos/rv-7.jpg', alt: 'RV relocation service' },
  { id: 8, src: '/photos/rv-8.jpg', alt: 'Professional RV transport' },
  { id: 9, src: '/photos/rv-9.jpg', alt: 'Recreational vehicle delivery' },
  { id: 10, src: '/photos/rv-10.jpg', alt: 'Cross-country RV hauling' },
  { id: 11, src: '/photos/rv-11.jpg', alt: 'Luxury RV transport' },
  { id: 12, src: '/photos/rv-12.jpg', alt: 'Safe RV delivery service' },
];

const Photos = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    document.body.style.overflow = 'auto';
  }, []);

  const goToPrevious = useCallback(() => {
    setSelectedIndex(prev => prev !== null ? (prev === 0 ? placeholderPhotos.length - 1 : prev - 1) : null);
  }, []);

  const goToNext = useCallback(() => {
    setSelectedIndex(prev => prev !== null ? (prev === placeholderPhotos.length - 1 ? 0 : prev + 1) : null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, goToPrevious, goToNext]);

  const preventContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const preventDragStart = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <SEOHead
        title="RV Transport Photo Gallery | RV HAULING - Motorhome, Travel Trailer & Fifth Wheel Delivery"
        description="Browse our photo gallery showcasing successful RV transport deliveries across Western Canada. See motorhome hauling, travel trailer transport, fifth wheel delivery, Class A motorhome transport, camper trailer hauling, and professional RV relocation services."
        keywords="RV transport photos, RV hauling gallery, motorhome hauling service, travel trailer transport, fifth wheel delivery, Class A motorhome transport, camper trailer hauling, RV relocation service, professional RV transport, recreational vehicle delivery, cross-country RV hauling, luxury RV transport, safe RV delivery service, RV transport Western Canada, Alberta RV hauling photos, BC RV transport gallery"
      />
      <div className="min-h-screen">
      <section className="bg-gradient-to-br from-sky-600 to-sky-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <Camera className="h-16 w-16 text-sky-200" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl text-sky-100 max-w-2xl mx-auto">
            Browse through our collection of successfully hauled RVs. See the quality and care we put into every transport.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {placeholderPhotos.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => openLightbox(index)}
                onContextMenu={preventContextMenu}
                className="group relative aspect-[4/3] bg-gray-200 rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 select-none"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                  draggable={false}
                  onDragStart={preventDragStart}
                  onContextMenu={preventContextMenu}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 pointer-events-none" />
              </div>
            ))}
          </div>

          <div className="mt-12 bg-sky-50 border border-sky-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-sky-900 mb-2">Want to see your RV here?</h3>
            <p className="text-sky-700">
              Every RV we haul could be featured in our gallery. Request a quote today and join our growing list of satisfied customers!
            </p>
          </div>
        </div>
      </section>

      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center select-none"
          onClick={closeLightbox}
          onContextMenu={preventContextMenu}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-gray-300 transition-colors z-10 p-2"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6 sm:h-8 sm:w-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 p-1 sm:p-2 bg-black/50 rounded-full hover:bg-black/70"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" />
          </button>

          <div
            className="w-full h-full flex items-center justify-center px-12 sm:px-16 md:px-20 py-12 sm:py-16"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={preventContextMenu}
          >
            <img
              src={placeholderPhotos[selectedIndex].src}
              alt={placeholderPhotos[selectedIndex].alt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl pointer-events-none"
              draggable={false}
              onDragStart={preventDragStart}
              onContextMenu={preventContextMenu}
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 p-1 sm:p-2 bg-black/50 rounded-full hover:bg-black/70"
            aria-label="Next photo"
          >
            <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" />
          </button>

          <div className="absolute bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 text-white text-xs sm:text-sm bg-black/50 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
            {selectedIndex + 1} / {placeholderPhotos.length}
          </div>
        </div>
      )}
      <AISummaryBlock />
      </div>
    </>
  );
};

export default Photos;
