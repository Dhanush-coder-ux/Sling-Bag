import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";

const ProductSlide = ({ image }) => {
  const images = Array.isArray(image) && image.length > 0 ? image : [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"
  ];

  return (
    <div className="w-full relative group">
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem key={index} className="flex justify-center items-center h-72 sm:h-96 md:h-[450px] p-4 bg-gray-50/50">
              <img
                src={src}
                alt={`Product ${index + 1}`}
                className="max-h-full max-w-full object-contain rounded-2xl transition-transform duration-300 hover:scale-105 cursor-pointer drop-shadow-sm"
                onClick={() => window.open(src, '_blank')}
                loading="lazy"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-2 bg-white/90 backdrop-blur-md shadow-md border-gray-200 text-gray-800 hover:bg-black hover:text-white" />
            <CarouselNext className="right-2 bg-white/90 backdrop-blur-md shadow-md border-gray-200 text-gray-800 hover:bg-black hover:text-white" />
          </>
        )}
      </Carousel>
    </div>
  );
};

export default ProductSlide;
