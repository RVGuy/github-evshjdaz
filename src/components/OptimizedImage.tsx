import { useState, memo } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

const OptimizedImage = ({
  src,
  alt,
  className = '',
  width = 1200,
  height = 800
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const optimizedSrc = src.includes('?')
    ? `${src}&fm=webp&q=80&auto=format,compress&w=${width}`
    : `${src}?fm=webp&q=80&auto=format,compress&w=${width}`;

  const fallbackSrc = src.includes('?')
    ? `${src}&q=80&w=${width}`
    : `${src}?q=80&w=${width}`;

  const handleLoad = () => setIsLoaded(true);
  const handleError = () => setHasError(true);

  return (
    <picture className={`relative ${className}`}>
      {!hasError && (
        <source
          srcSet={`${optimizedSrc}&w=400 400w, ${optimizedSrc}&w=800 800w, ${optimizedSrc}&w=${width} ${width}w`}
          sizes="(max-width: 400px) 400px, (max-width: 800px) 800px, 1200px"
          type="image/webp"
        />
      )}
      <img
        src={hasError ? fallbackSrc : optimizedSrc}
        alt={alt}
        loading="lazy"
        className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transition: 'opacity 0.3s ease-in-out',
          WebkitTransition: 'opacity 0.3s ease-in-out'
        }}
        decoding="async"
        width={width}
        height={height}
        onLoad={handleLoad}
        onError={handleError}
      />
    </picture>
  );
};

export default memo(OptimizedImage);