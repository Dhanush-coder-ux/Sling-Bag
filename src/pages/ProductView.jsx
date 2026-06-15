import ProductSlide from '../components/ProductSlide';
import React, { useContext, useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { isMobile } from 'react-device-detect';

import { Counter } from '../components/Counter';
import { ProductContext } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';

const ProductView = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  
  const { products, productInfo, getProductInfo } = useContext(ProductContext);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (productId) {
      setLoading(true);
      getProductInfo({ productId, setLoading });
      window.scrollTo(0, 0); 
    }
  }, [productId]);


  const recommendedProducts = useMemo(() => {
    if (!productInfo) return [];
    const baseProducts =
      products.filteredProducts?.length > 0
        ? products.filteredProducts
        : products.allProducts;

    if (!Array.isArray(baseProducts) || baseProducts.length === 0) return [];

    const otherProducts = baseProducts.filter(
      p => String(p.id) !== String(productId)
    );

    const sameCategory = otherProducts.filter(
      p => p.category === productInfo.category
    );

    const others = otherProducts.filter(
      p => p.category !== productInfo.category
    );

    return [...sameCategory, ...others].slice(0, 4);
  }, [products, productInfo, productId]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* --- BREADCRUMBS --- */}
        {!loading && Object.keys(productInfo).length > 0 && (
            <nav className="flex mb-8 text-sm text-gray-500 font-medium">
                <button onClick={() => navigate('/collections')} className="hover:text-black transition">Collections</button>
                <span className="mx-2">/</span>
                <span className="capitalize">{productInfo.category}</span>
                <span className="mx-2">/</span>
                <span className="text-black">{productInfo.title}</span>
            </nav>
        )}

        {/* --- MAIN PRODUCT SPLIT LAYOUT --- */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 animate-pulse">
            <div className="aspect-[4/5] bg-gray-200 rounded-[2rem]"></div>
            <div className="pt-8">
              <div className="h-10 bg-gray-200 rounded-lg w-3/4 mb-6"></div>
              <div className="h-8 bg-gray-200 rounded-lg w-1/4 mb-8"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-10"></div>
              <div className="h-14 bg-gray-200 rounded-xl w-full"></div>
            </div>
          </div>
        ) : Object.keys(productInfo).length > 0 ? (
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Left: Product Images */}
            <div className="w-full">
              <div className="sticky top-24">
                <div className="rounded-[2rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
                   <ProductSlide image={productInfo.image_urls} />
                </div>
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="w-full flex flex-col pt-4 lg:pt-8">
              
              <div className="mb-8 border-b border-gray-100 pb-8">
                <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
                  {productInfo.title}
                </h1>
                <p className="text-3xl font-extrabold text-gray-900">
                  ₹{productInfo.price?.toLocaleString()}
                </p>
              </div>

              <div className="mb-12">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                   Product Details
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  {productInfo.description}
                </p>
              </div>

              {/* Action Area */}
              <div className="mt-auto bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center gap-4">
                
                <div className="w-full sm:w-auto bg-white rounded-xl shadow-sm border border-gray-200">
                   <Counter
                      key={productId}
                      productId={productId}
                      className="p-1"
                      productCurQuantity={productInfo.cart_quantity || 0}
                    />
                </div>
                
                <button className="w-full flex-1 relative overflow-hidden px-8 py-4 rounded-xl bg-black text-white font-bold group hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)] transition-all">
                    <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                        Customize & Order
                    </span>
                    <div className="absolute inset-0 w-full h-full bg-gray-800 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
                </button>
              </div>

            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                 <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </div>
             <h1 className="font-extrabold text-3xl text-gray-900 mb-2">Product Not Found</h1>
             <p className="text-gray-500 font-medium">We couldn't find the product you're looking for.</p>
             <button onClick={() => navigate('/collections')} className="mt-8 px-6 py-3 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition">Return to Collection</button>
          </div>
        )}

        {/* --- SIMILAR PRODUCTS --- */}
        {!loading && recommendedProducts.length > 0 && (
            <div className="mt-32 pt-16 border-t border-gray-100">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-10 text-center md:text-left">
                    You Might Also Like
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {recommendedProducts.map((item) => (
                        <ProductCard
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            description={item.description}
                            price={item.price}
                            images={item.image_urls}
                            isLatest={item.is_latest}
                        />
                    ))}
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default ProductView;