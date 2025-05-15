
import React, { useState } from 'react';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from './Button';
import { Badge } from './Badge';
import { toast } from '@/components/ui/sonner';
import { Zap } from 'lucide-react';

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  packDetails: {
    name: string;
    price: number;
    originalPrice?: number;
    type: 'diamond' | 'pass' | 'event';
  } | null;
}

const CheckoutDialog = ({ open, onOpenChange, packDetails }: CheckoutDialogProps) => {
  const [playerID, setPlayerID] = useState('');
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlayerIDChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow digits and limit to 10 characters (MLBB IDs are typically 8-10 digits)
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPlayerID(value);
  };

  const isPlayerIDValid = () => {
    // MLBB IDs are typically 8-10 digits
    return playerID.length >= 8 && playerID.length <= 10;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isPlayerIDValid()) {
      toast.error("Please enter a valid Player ID (8-10 digits)");
      return;
    }
    
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onOpenChange(false);
      
      // Clear form data
      setPlayerID('');
      setEmail('');
      
      // Show success message
      toast.success("Order placed successfully! Your diamond purchase will be credited to your account shortly.");
    }, 2000);
  };
  
  if (!packDetails) return null;

  return (
    <div className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50 ${open ? 'block' : 'hidden'}`}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-brand-900">Complete Your Purchase</DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            Please enter your MLBB details to complete the purchase.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
            <div>
              <h3 className="font-semibold text-brand-900">{packDetails.name}</h3>
              <div className="flex items-center gap-2">
                {packDetails.originalPrice && (
                  <span className="text-sm text-error-600 line-through">₹{packDetails.originalPrice}</span>
                )}
                <span className="font-bold text-brand-600">₹{packDetails.price}</span>
              </div>
            </div>
            <Badge variant="error" icon={<Zap size={14} />}>
              {packDetails.type === 'diamond' ? 'Diamonds' : 
               packDetails.type === 'pass' ? 'Subscription' : 'Event'}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="playerID" className="text-sm font-medium">
              Player ID <span className="text-red-500">*</span>
            </label>
            <input
              id="playerID"
              type="text"
              value={playerID}
              onChange={handlePlayerIDChange}
              className="w-full rounded-md border border-gray-300 p-2"
              placeholder="Enter your MLBB ID"
              required
            />
            <p className="text-xs text-gray-500">
              Find your ID on your MLBB profile page
            </p>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email (Optional)
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 p-2"
              placeholder="For order confirmation"
            />
          </div>
          
          <div className="pt-2">
            <Button 
              type="submit" 
              variant="brand-primary" 
              className="w-full"
              disabled={isProcessing || !playerID}
            >
              {isProcessing ? "Processing..." : "Pay Now"}
            </Button>
          </div>
        </form>
        
        <div className="mt-4 text-xs text-center text-gray-500">
          By completing this purchase, you agree to our Terms of Service
        </div>
      </DialogContent>
    </div>
  );
};

export default CheckoutDialog;
