
import React, { useState, useEffect } from "react";
import { DefaultPageLayout } from "@/components/DefaultPageLayout";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ToggleGroup } from "@/components/ToggleGroup";
import { IconWithBackground } from "@/components/IconWithBackground";
import { IconButton } from "@/components/IconButton";
import CheckoutDialog from "@/components/CheckoutDialog";
import { BannerSlider } from "@/components/BannerSlider";
import { DiamondCategoryTabs } from "@/components/DiamondCategoryTabs";
import { specialPasses } from "@/data/diamondPacksNew";
import { Diamond, Zap, Star, Crown, Moon, MessageCircle } from 'lucide-react';
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [filterType, setFilterType] = useState("diamonds");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<any>(null);
  const [passImages, setPassImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchPassImages = async () => {
      try {
        const imageUrls: Record<string, string> = {};
        
        for (const pass of specialPasses) {
          const { data } = supabase
            .storage
            .from('mlbb-store')
            .getPublicUrl(pass.imageKey);
            
          imageUrls[pass.id] = data.publicUrl;
        }
        
        setPassImages(imageUrls);
      } catch (error) {
        console.error('Error fetching pass images:', error);
      }
    };

    fetchPassImages();
  }, []);

  const handlePurchase = (pack: any) => {
    setSelectedPack(pack);
    setCheckoutOpen(true);
  };

  const handleRechargeNow = () => {
    // Scroll to diamond packs section
    document.getElementById("diamond-packs")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'star': return <Star size={14} />;
      case 'crown': return <Crown size={14} />;
      case 'moon': return <Moon size={14} />;
      default: return <Star size={14} />;
    }
  };

  return (
    <DefaultPageLayout>
      <div className="flex h-full w-full flex-col items-start">
        {/* Banner Slider */}
        <BannerSlider />

        {/* Main Content */}
        <div className="flex w-full flex-col items-center gap-12 bg-default-background px-6 py-12">
          {/* Diamond Packs Section */}
          <div id="diamond-packs" className="flex w-full max-w-[1280px] flex-col items-start gap-8">
            <div className="flex w-full items-center justify-between flex-wrap gap-4">
              <span className="text-heading-1 font-heading-1 text-brand-900">
                Diamond Packs
              </span>
              <ToggleGroup value={filterType} onValueChange={setFilterType}>
                <ToggleGroup.Item value="diamonds">
                  Diamonds
                </ToggleGroup.Item>
                <ToggleGroup.Item value="passes">
                  Passes
                </ToggleGroup.Item>
                <ToggleGroup.Item value="events">
                  Events
                </ToggleGroup.Item>
              </ToggleGroup>
            </div>

            {filterType === "diamonds" && (
              <DiamondCategoryTabs onPurchase={handlePurchase} />
            )}
          </div>

          {/* Special Passes Section */}
          <div className="flex w-full max-w-[1280px] flex-col items-start gap-8">
            <span className="text-heading-1 font-heading-1 text-brand-900">
              Special Passes
            </span>
            <div className="w-full items-start gap-6 grid grid-cols-3 sm:grid-cols-2 mobile:grid mobile:grid-cols-1">
              {specialPasses.map((pass) => (
                <div 
                  key={pass.id} 
                  className="flex flex-col items-start gap-4 rounded-lg bg-brand-900 px-8 py-8 hover-scale"
                >
                  <div className="w-full h-40 mb-2 rounded-lg overflow-hidden">
                    {passImages[pass.id] ? (
                      <img 
                        src={passImages[pass.id]} 
                        alt={pass.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-brand-800 flex items-center justify-center">
                        <Diamond size={48} className="text-neutral-300" />
                      </div>
                    )}
                  </div>
                  <Badge 
                    variant={pass.badge.variant} 
                    icon={getBadgeIcon(pass.badge.icon)}
                  >
                    {pass.badge.text}
                  </Badge>
                  <span className="text-heading-2 font-heading-2 text-white">
                    {pass.name}
                  </span>
                  <span className="text-body font-body text-neutral-300">
                    {pass.description}
                  </span>
                  <Button
                    variant="brand-secondary"
                    onClick={() => handlePurchase(pass)}
                  >
                    {pass.buttonText}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Limited Time Events Section */}
          <div className="flex w-full max-w-[1280px] flex-col items-start gap-8">
            <span className="text-heading-1 font-heading-1 text-brand-900">
              Limited Time Events
            </span>
            <div className="w-full items-start gap-6 grid grid-cols-2 mobile:grid mobile:grid-cols-1">
              <div className="flex flex-col items-start gap-4 rounded-lg bg-brand-800 px-8 py-8 hover-scale">
                <Badge variant="error" icon={<Zap size={14} />}>
                  Limited Time
                </Badge>
                <span className="text-heading-2 font-heading-2 text-white">
                  Diamond Bonus Event
                </span>
                <span className="text-body font-body text-neutral-300">
                  Get 20% extra diamonds on all purchases above ₹500
                </span>
                <Button
                  variant="brand-secondary"
                  onClick={handleRechargeNow}
                >
                  Recharge Now
                </Button>
              </div>
              <div className="flex flex-col items-start gap-4 rounded-lg bg-brand-800 px-8 py-8 hover-scale">
                <Badge variant="warning" icon={<Star size={14} />}>
                  Special Offer
                </Badge>
                <span className="text-heading-2 font-heading-2 text-white">
                  First Purchase Bonus
                </span>
                <span className="text-body font-body text-neutral-300">
                  Double diamonds on your first purchase today
                </span>
                <Button
                  variant="brand-secondary"
                  onClick={handleRechargeNow}
                >
                  Buy Diamonds
                </Button>
              </div>
            </div>
          </div>

          {/* Disclaimer Section */}
          <div className="flex w-full max-w-[1280px] flex-col items-center gap-4 rounded-lg bg-neutral-100 px-8 py-8">
            <span className="text-body font-body text-subtext-color text-center">
              Restless Diamond Store is an independent recharge shop and not
              officially affiliated with Moonton or Mobile Legends: Bang Bang
            </span>
          </div>
        </div>

        {/* Chat Button */}
        <div className="flex items-start fixed bottom-6 right-6 z-20">
          <IconButton
            variant="brand-primary"
            size="large"
            icon={<MessageCircle size={24} />}
            onClick={() => toast.success("Support chat is coming soon!")}
          />
        </div>
      </div>

      {/* Checkout Dialog */}
      <CheckoutDialog 
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        packDetails={selectedPack}
      />
    </DefaultPageLayout>
  );
};

export default Index;
