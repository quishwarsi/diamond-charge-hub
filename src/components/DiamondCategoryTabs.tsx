
import React, { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Diamond, Star } from "lucide-react";
import { diamondCategories } from "@/data/diamondPacksNew";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { IconWithBackground } from "./IconWithBackground";
import { supabase } from "@/integrations/supabase/client";

interface DiamondCategoryTabsProps {
  onPurchase: (pack: any) => void;
}

export const DiamondCategoryTabs = ({ onPurchase }: DiamondCategoryTabsProps) => {
  const [activeTab, setActiveTab] = useState("low");
  const [categoryImages, setCategoryImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchCategoryImages = async () => {
      try {
        const imageUrls: Record<string, string> = {};
        
        for (const category of diamondCategories) {
          const { data } = supabase
            .storage
            .from('mlbb-store')
            .getPublicUrl(category.imageKey);
            
          imageUrls[category.id] = data.publicUrl;
        }
        
        setCategoryImages(imageUrls);
      } catch (error) {
        console.error('Error fetching category images:', error);
      }
    };

    fetchCategoryImages();
  }, []);

  return (
    <Tabs defaultValue="low" className="w-full" onValueChange={setActiveTab}>
      <TabsList className="flex w-full flex-wrap mb-6">
        {diamondCategories.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            className="flex-1 min-w-[150px]"
          >
            {category.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {diamondCategories.map((category) => (
        <TabsContent key={category.id} value={category.id} className="mt-0">
          <div className="w-full items-start gap-6 grid grid-cols-3 md:grid-cols-2 sm:grid-cols-2 mobile:grid mobile:grid-cols-1">
            {category.packs.map((pack) => (
              <div
                key={pack.id}
                className="flex flex-col items-start gap-4 rounded-lg border border-solid border-neutral-border bg-neutral-50 px-6 py-6 diamond-card"
              >
                <div className="flex w-full justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      {categoryImages[category.id] && (
                        <img 
                          src={categoryImages[category.id]} 
                          alt="Diamond Pack" 
                          className="h-full w-full object-cover"
                        />
                      )}
                      {!categoryImages[category.id] && (
                        <IconWithBackground size="large" icon={<Diamond size={24} />} />
                      )}
                    </div>
                  </div>
                  {pack.badge && (
                    <Badge
                      variant={pack.badge.variant}
                      icon={<Star size={16} />}
                    >
                      {pack.badge.text}
                    </Badge>
                  )}
                </div>
                <div className="flex w-full flex-col items-start gap-2">
                  <span className="text-heading-2 font-heading-2 text-brand-900">
                    {pack.diamonds} Diamonds
                  </span>
                  <span className="text-heading-3 font-heading-3 text-brand-600">
                    ₹{pack.price}
                  </span>
                </div>
                <Button
                  className="h-8 w-full flex-none hover-scale"
                  onClick={() => onPurchase(pack)}
                >
                  Buy Now
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};
