import React, { useState, useEffect } from 'react';

interface SlideshowImage {
  src: string;
  alt: string;
}

// Default images - you can add more images to public/images/slideshow/
const defaultImages: SlideshowImage[] = [
  { src: '/images/slideshow/ChatGPT Image Aug 21, 2025, 01_49_33 PM.png', alt: 'Sansar\'s Parking Adventure' },
];

const ImageSlideshow: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images, setImages] = useState<SlideshowImage[]>(defaultImages);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-advance slideshow (only if there are multiple images)
  useEffect(() => {
    if (images.length <= 1) return; // Don't auto-advance for single image
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % images.length
      );
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  // Load additional images from the slideshow folder
  useEffect(() => {
    const loadImages = async () => {
      setIsLoading(true);
      try {
        // Try to load additional images (you can add jpg, png, gif files to public/images/slideshow/)
        const additionalImages: SlideshowImage[] = [
          // Add more image paths here as needed
          // { src: '/images/slideshow/your-image1.jpg', alt: 'Your Image 1' },
          // { src: '/images/slideshow/your-image2.png', alt: 'Your Image 2' },
        ];
        
        // Combine default and additional images
        const allImages: SlideshowImage[] = [...defaultImages, ...additionalImages];
        setImages(allImages);
      } catch (error) {
        console.log('Using default images only');
        setImages(defaultImages);
      }
      setIsLoading(false);
    };

    loadImages();
  }, []);

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % images.length
    );
  };

  if (isLoading || images.length === 0) {
    return (
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <div className="animate-pulse">Loading slideshow...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-gray-800 to-gray-900 py-3 md:py-4 mt-6">
      <div className="container mx-auto px-4">
        {/* Slideshow Header */}
        <div className="text-center mb-4">
          <h3 className="text-lg md:text-xl font-baloo font-bold text-white mb-1">
            📸 Sansar's Parking Chronicles
          </h3>
          <p className="text-xs md:text-sm text-gray-300 font-fredoka">
            A visual journey through the parking adventures
          </p>
        </div>

        {/* Slideshow Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Image Display */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-black">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-16 md:h-20 object-cover"
                    onError={(e) => {
                      console.log(`Failed to load image: ${image.src}`);
                      // You can add fallback image logic here if needed
                    }}
                  />
                  {/* Image Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                    <div className="text-white text-center">
                      <div className="font-baloo font-bold text-sm">
                        {image.alt}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows (only show if there are multiple images) */}
            {images.length > 1 && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                  aria-label="Previous image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                  aria-label="Next image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Dots Indicator (only show if there are multiple images) */}
          {images.length > 1 && (
            <div className="flex justify-center mt-4 space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentImageIndex
                      ? 'bg-white scale-125'
                      : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Image Counter */}
          <div className="text-center mt-2">
            <span className="text-gray-400 text-sm font-fredoka">
              {currentImageIndex + 1} of {images.length}
            </span>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-center mt-6 text-gray-400 text-sm font-fredoka">
          💡 Add your own images to <code className="bg-gray-700 px-2 py-1 rounded text-yellow-300">public/images/slideshow/</code> folder
        </div>
      </div>
    </div>
  );
};

export default ImageSlideshow;
