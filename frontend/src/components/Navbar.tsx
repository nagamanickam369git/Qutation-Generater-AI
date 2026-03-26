import React from 'react';
import { Laptop, ShoppingCart, User } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-teal-600 sticky top-0 z-50 px-8 py-4 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-3 text-white font-black text-2xl tracking-tight">
        <div className="bg-white text-teal-600 p-2 rounded-xl shadow-inner">
          <Laptop size={24} />
        </div>
        <span className="uppercase tracking-widest">TechStore</span>
      </div>
      
      <div className="hidden lg:flex items-center gap-10 text-teal-50 font-bold uppercase text-[10px] tracking-[0.2em]">
        <a href="#" className="hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-white">Inventory</a>
        <a href="#" className="hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-white">Enterprise</a>
        <a href="#" className="hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-white">Support</a>
      </div>

      <div className="flex items-center gap-6 text-white">
         <ShoppingCart size={20} className="cursor-pointer hover:scale-110 transition-transform" />
         <User size={20} className="cursor-pointer hover:scale-110 transition-transform" />
      </div>
    </nav>
  );
};

export default Navbar;
