import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import Chatbot from './components/Chatbot';

// Reliable high-quality fallback image
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=600";

const API_BASE_URL = "https://65phj7g7-5060.inc1.devtunnels.ms";

const QuotationGenerator: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [bundleRules, setBundleRules] = useState<any[]>([]);
  const [bulkRules, setBulkRules] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [botInput, setBotInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/products`);
        setProducts(response.data.products);
        setBundleRules(response.data.bundle_rules);
        setBulkRules(response.data.bulk_discount_rules);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRequestQuotation = (product: any) => {
    setSelectedProduct(null);
    setBotInput(`Generate quotation for ${product.item_name} ${product.model} price ₹${product.unit_price}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-teal-100">
      <Navbar />
      <Hero />

      <main className="w-full px-8 py-12">
        <div className="flex justify-between items-end mb-12 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <h2 className="text-[10px] font-black text-teal-600 uppercase tracking-[0.4em]">Live Inventory</h2>
            <p className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Available Systems & Accessories</p>
          </div>
          <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
            {products.length} Items Active
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-8">
            {products.map((product) => (
              <ProductCard 
                key={product.product_code} 
                laptop={{
                  ...product,
                  name: product.item_name,
                  price: product.unit_price.toLocaleString(),
                  specs: product.description
                }} 
                bundleRules={bundleRules}
                bulkRules={bulkRules}
                fallbackImage={FALLBACK_IMAGE} 
                onShowDetails={setSelectedProduct} 
              />
            ))}
          </div>
        )}
      </main>

      <ProductDetailsModal 
        product={selectedProduct ? {
          ...selectedProduct,
          name: selectedProduct.item_name,
          price: selectedProduct.unit_price.toLocaleString(),
          specs: selectedProduct.description
        } : null} 
        fallbackImage={FALLBACK_IMAGE} 
        onClose={() => setSelectedProduct(null)} 
        onRequestQuotation={handleRequestQuotation}
      />

      <Chatbot initialInput={botInput} />
    </div>
  );
};

export default QuotationGenerator;
