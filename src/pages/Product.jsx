import React, { useContext, useEffect, useState } from 'react'
import { MobileAppBar } from '../section/MobileAppBar';
import { ProductCard } from '../components/ProductCard';
import { isMobile } from 'react-device-detect';

import { chips } from '../constant';
import { Chip } from '../components/Chip';
import { ProductContext } from '../context/ProductContext';
import { ProductSkeleton } from "../components/ProductSkeleton";


export const ProductsPage = () => {

  const [loading, setLoading] = useState(true);
  const [selectedChipText,setChipClicked]=useState("All");

  const { getProducts,products,setProducts, setProductInfo } = useContext(ProductContext);

      useEffect(() => {
        setProductInfo({})
        getProducts({setLoading})
      }, []);


  // Toggle category filter
const toggle = (value) => {

  if (value === "All") {
    setProducts(prev=>({
      ...prev,
      filteredProducts:prev.allProducts
    }))
    
    return 
    
  }
  if (value=="low to high") {
    setProducts(prev=>({...prev,filteredProducts:products.allProducts.sort((a, b) => a.price - b.price)}));
  } else if (value=="high to low") {
    setProducts(prev=>({...prev,filteredProducts:products.allProducts.sort((a, b) => b.price - a.price)}));
  }else{
    setProducts(prev=>({...prev,filteredProducts:products.allProducts.filter((item)=>item['category']==value)}))
  }
};



  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Premium Header */}
      <div className="bg-white border-b border-gray-100 pt-16 pb-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                The Collection
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto font-medium">
                Discover our curated selection of premium bags, designed for modern life and crafted with exceptional detail.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
            <h2 className="text-lg font-bold text-gray-900">Filters</h2>
          </div>
          
          <div className="flex flex-row overflow-x-auto whitespace-nowrap no-scrollbar pb-2 md:pb-0 gap-3">
             {chips.map((value) => (
                    <Chip
                      key={value}
                      text={value}
                      selectedChip={selectedChipText}
                      setChipClicked={setChipClicked}
                      toggle={toggle}
                    />
                  ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {loading ? (
            Array(8)
              .fill(0)
              .map((_, index) => <ProductSkeleton key={index} />)
          ) : (
            products.filteredProducts.map((item, index) => (
              <ProductCard
                key={index}
                id={item.id}
                title={item.title}
                description={item.description}
                price={item.price}
                images={item.image_urls}
                isLatest={item.is_latest}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
