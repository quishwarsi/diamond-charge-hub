
import React, { useState } from "react";
import { DefaultPageLayout } from "@/components/DefaultPageLayout";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ToggleGroup } from "@/components/ToggleGroup";
import { IconWithBackground } from "@/components/IconWithBackground";
import { IconButton } from "@/components/IconButton";
import CheckoutDialog from "@/components/CheckoutDialog";
import { BannerSlider } from "@/components/BannerSlider";
import { DiamondCategoryTabs } from "@/components/DiamondCategoryTabs";
import { specialPasses, eventBundles } from "@/data/diamondPacks";
import { Diamond, Zap, Star, Crown, Moon, MessageCircle, ShoppingCart } from 'lucide-react';
import { toast } from "@/components/ui/sonner";

const Index = () => {
  const [filterType, setFilterType] = useState("diamonds");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<any>(null);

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
                  <Badge 
                    variant={pass.badge.variant} 
                    icon={pass.badge.icon === 'star' ? <Star size={14} /> : 
                           pass.badge.icon === 'crown' ? <Crown size={14} /> : 
                           <Moon size={14} />}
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
              {eventBundles.map((event) => (
                <div 
                  key={event.id}
                  className="flex flex-col items-start gap-4 rounded-lg bg-brand-800 px-8 py-8 hover-scale"
                >
                  <Badge 
                    variant={event.badge.variant} 
                    icon={event.badge.icon === 'zap' ? <Zap size={14} /> : 
                           <Star size={14} />}
                  >
                    {event.badge.text}
                  </Badge>
                  <span className="text-heading-2 font-heading-2 text-white">
                    {event.name}
                  </span>
                  <span className="text-body font-body text-neutral-300">
                    {event.description}
                  </span>
                  <Button
                    variant="brand-secondary"
                    onClick={() => handlePurchase(event)}
                  >
                    {event.buttonText}
                  </Button>
                </div>
              ))}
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
