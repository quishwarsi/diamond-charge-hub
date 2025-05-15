
import React, { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "./Badge";
import { Zap } from "lucide-react";

interface BannerImage {
  id: string;
  url: string;
  title?: string;
}

export const BannerSlider = () => {
  const [bannerImages, setBannerImages] = useState<BannerImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchBannerImages = async () => {
      setIsLoading(true);
      try {
        // Attempt to fetch images from Supabase storage
        const { data: storageData, error: storageError } = await supabase
          .storage
          .from('mlbb-store')
          .list('banners');

        if (storageError) {
          console.error('Error fetching banner images:', storageError);
          usePlaceholderImages();
          return;
        }

        if (storageData && storageData.length > 0) {
          const imageFiles = storageData.filter(file => 
            file.name.endsWith('.jpg') || 
            file.name.endsWith('.png') || 
            file.name.endsWith('.jpeg') ||
            file.name.endsWith('.webp')
          );

          if (imageFiles.length > 0) {
            const images = await Promise.all(
              imageFiles.map(async (file) => {
                const { data: url } = supabase
                  .storage
                  .from('mlbb-store')
                  .getPublicUrl(`banners/${file.name}`);
                
                return {
                  id: file.id,
                  url: url.publicUrl,
                  title: file.name.split('.')[0].replace(/_/g, ' ')
                };
              })
            );

            setBannerImages(images);
          } else {
            usePlaceholderImages();
          }
        } else {
          usePlaceholderImages();
        }
      } catch (error) {
        console.error('Error in banner image loading:', error);
        usePlaceholderImages();
      } finally {
        setIsLoading(false);
      }
    };

    const usePlaceholderImages = () => {
      // Use placeholder images if no images from Supabase or if there's an error
      setBannerImages([
        {
          id: 'placeholder1',
          url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679',
          title: 'Special Event'
        },
        {
          id: 'placeholder2',
          url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158',
          title: 'Collaboration'
        },
        {
          id: 'placeholder3',
          url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
          title: 'Buy Diamonds'
        }
      ]);
    };

    fetchBannerImages();

    // Auto-slide functionality
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => 
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  // Handle manual swipe
  const handleSlideChange = (index: number) => {
    setActiveIndex(index);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] w-full items-center justify-center bg-brand-900">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-300 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden">
      <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
        <CarouselContent>
          {bannerImages.map((image, index) => (
            <CarouselItem key={image.id} onSelect={() => handleSlideChange(index)}>
              <div className="relative flex min-h-[450px] mobile:min-h-[300px] w-full items-center justify-center p-0">
                <img
                  src={image.url}
                  alt={image.title || `Banner Image ${index + 1}`}
                  className="h-full w-full object-cover absolute inset-0"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                
                <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4 p-6 z-10">
                  <Badge variant="error" icon={<Zap size={16} />}>
                    {image.title || `Featured Event ${index + 1}`}
                  </Badge>
                  <h2 className="text-heading-1 font-heading-1 text-white text-center">
                    Restless Store
                  </h2>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {bannerImages.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${index === activeIndex ? "bg-white w-4" : "bg-white/50"}`}
            onClick={() => handleSlideChange(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};
