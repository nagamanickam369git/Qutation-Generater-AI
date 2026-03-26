import React from 'react';
import { ChevronRight, Tag, Sparkles, Layers } from 'lucide-react';

interface ProductCardProps {
  laptop: any;
  bundleRules?: any[];
  bulkRules?: any[];
  fallbackImage: string;
  onShowDetails: (laptop: any) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ laptop, bundleRules, bulkRules, fallbackImage, onShowDetails }) => {
  const hasDiscount = laptop.discount_percent > 0;
  const originalPrice = hasDiscount 
    ? (laptop.unit_price / (1 - laptop.discount_percent / 100))
    : null;

  // Determine if this item is an accessory for bundle highlighting
  const isAccessory = laptop.product_code?.includes("-ACC-");
  const isLaptop = laptop.product_code?.includes("-LAP-");

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-teal-100/50 transition-all duration-500 flex flex-col h-full shadow-sm relative">
      
      {/* Top Right Offer Badge */}
      {hasDiscount && (
        <div className="absolute top-3 right-3 z-20 bg-red-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-xl flex items-center gap-1.5 animate-in fade-in zoom-in duration-500">
          <Tag size={10} /> {laptop.discount_percent}% OFF
        </div>
      )}

      {/* Bundle/Combo Highlight */}
      {isAccessory && (
        <div className="absolute top-3 left-3 z-20 bg-amber-400 text-slate-900 text-[8px] font-black px-2 py-1 rounded-md uppercase tracking-tighter shadow-lg flex items-center gap-1 border border-amber-500/20">
          <Sparkles size={8} /> Combo Deal Available
        </div>
      )}
      
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-50/50 group-hover:bg-white transition-colors duration-500">
        <img 
          src={laptop.img || fallbackImage} 
          alt={laptop.name} 
          onError={(e:any) => { e.target.onerror = null; e.target.src = fallbackImage; }}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest shadow-lg border border-white/10">
          {laptop.brand}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1 bg-white">
        <h3 className="font-bold text-slate-800 text-base leading-tight mb-2 group-hover:text-teal-600 transition-colors uppercase tracking-tight line-clamp-1">{laptop.name}</h3>
        <p className="text-[10px] text-slate-400 font-medium line-clamp-2 mb-4 group-hover:text-slate-500 transition-colors uppercase tracking-tight leading-relaxed">{laptop.specs}</p>
        
        {/* Special Offer Indicators */}
        <div className="space-y-1.5 mb-4">
          {isAccessory && (
            <div className="flex items-center gap-2 text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md border border-amber-100">
              <Layers size={10} /> Buy with any Laptop for extra 10% off
            </div>
          )}
          {bulkRules && bulkRules.length > 0 && (
            <div className="flex items-center gap-2 text-[9px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-md border border-teal-100">
              <Sparkles size={10} /> Extra 5% off on 10+ Units
            </div>
          )}
        </div>

        <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-50">
          <div className="flex flex-col">
            {hasDiscount && originalPrice && (
              <span className="text-[10px] text-slate-400 line-through font-bold">₹{Math.round(originalPrice).toLocaleString()}</span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-teal-600 font-black text-2xl tracking-tighter">₹{laptop.price}</span>
              <span className="text-[10px] text-slate-400 font-bold">INR</span>
            </div>
          </div>
          <button 
            onClick={() => onShowDetails(laptop)}
            className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-teal-600 transition-colors flex items-center gap-1 group/btn pb-1"
          >
            Details <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
