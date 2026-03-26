import React from 'react';
import { X, Zap } from 'lucide-react';

interface ProductDetailsModalProps {
  product: any;
  fallbackImage: string;
  onClose: () => void;
  onRequestQuotation: (product: any) => void;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, fallbackImage, onClose, onRequestQuotation }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-white max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="relative h-[300px] bg-slate-50">
          <img 
            src={product.img} 
            alt={product.name} 
            onError={(e:any) => { e.target.onerror = null; e.target.src = fallbackImage; }}
            className="w-full h-full object-cover" 
          />
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/50 backdrop-blur-md hover:bg-white text-slate-800 p-2 rounded-lg transition-all shadow-md">
            <X size={18} />
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-teal-600 font-bold uppercase text-[9px] tracking-widest mb-1">{product.brand}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-none">{product.name}</h3>
            </div>
            <div className="text-right">
               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Price</p>
               <span className="text-2xl font-black text-teal-600 tracking-tighter">₹{product.price}</span>
            </div>
          </div>
          
          <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 space-y-3">
            <h4 className="font-bold text-slate-800 uppercase text-[9px] tracking-widest flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div> Specifications
            </h4>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              {product.specs}
            </p>
          </div>

          <button 
            onClick={() => onRequestQuotation(product)}
            className="w-full bg-teal-600 text-white font-bold uppercase text-[10px] tracking-widest py-4 rounded-xl hover:bg-teal-700 transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95"
          >
            <Zap size={16} fill="white" /> Instant Quotation
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
