import React, { useContext, useEffect, useState, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductContext } from '../context/ProductContext';
import { ProductSkeleton } from "../components/ProductSkeleton";
import { Search, X, ChevronDown, Check, PackageOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 🎨 Custom Animated Luxury Dropdown Component
const CustomDropdown = ({ label, options, value, onChange, align = "left" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full sm:w-auto flex items-center justify-between gap-3 bg-white rounded-2xl border px-4 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 select-none ${
          isOpen ? 'border-black ring-2 ring-black/5 shadow-md' : 'border-gray-200/90 hover:border-gray-300'
        }`}
      >
        <span className="text-xs font-semibold text-gray-400 mr-1 hidden sm:inline">
          {label}:
        </span>
        <span className="text-gray-900 truncate max-w-[130px]">
          {selectedOption.label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-180 text-black' : ''
          }`}
        />
      </button>

      {/* Popover Menu with safe alignment */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute mt-2 min-w-[200px] w-full sm:w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 p-1.5 z-50 overflow-hidden ${
              align === 'right' ? 'right-0 left-auto origin-top-right' : 'left-0 sm:left-0 right-auto origin-top-left'
            }`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isSelected
                      ? 'bg-black text-white shadow-sm'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-black'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 ml-2 flex-shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ProductsPage = () => {
  const { getProducts, products } = useContext(ProductContext);
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const hasProducts = Boolean(products?.allProducts && products.allProducts.length > 0);
  const [loading, setLoading] = useState(!hasProducts);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    if (!hasProducts) {
      getProducts({ setLoading });
    }
  }, []);

  const [categoriesList, setCategoriesList] = useState([
    { label: "All Categories", value: "All" },
    { label: "Men", value: "men" },
    { label: "Women", value: "women" },
    { label: "Kids", value: "kids" },
  ]);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await fetch("http://localhost:8000/categories");
        const data = await res.json();
        if (data && data.categories) {
          const dynamicCats = data.categories.map((c) => ({
            label: c.charAt(0).toUpperCase() + c.slice(1),
            value: c.toLowerCase(),
          }));
          setCategoriesList([{ label: "All Categories", value: "All" }, ...dynamicCats]);
        }
      } catch (e) {
        console.error("Error fetching categories:", e);
      }
    };
    fetchCats();
  }, []);

  const categories = categoriesList;

  const sortOptions = [
    { label: "Relevance", value: "recommended" },
    { label: "Price: Low to High", value: "price_asc" },
    { label: "Price: High to Low", value: "price_desc" },
    { label: "Newest First", value: "newest" },
  ];

  // Dynamic filtering & sorting
  const filteredAndSortedProducts = useMemo(() => {
    let list = products?.allProducts || [];

    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(item => 
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.category && String(item.category).toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (selectedCategory !== "All") {
      list = list.filter(item => 
        String(item.category || '').toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 3. Sorting
    list = [...list];
    if (sortBy === "price_asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "newest") {
      list.sort((a, b) => (b.is_latest ? 1 : 0) - (a.is_latest ? 1 : 0));
    }

    return list;
  }, [products?.allProducts, searchQuery, selectedCategory, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("recommended");
  };

  return (
    <div className="min-h-screen bg-gray-50/40 pb-16 max-sm:mb-20">
      
      {/* 🔍 Sticky Top Control Bar: [ Search Bar ] [ Categories ] [ Relevance ] */}
      <div className="sticky top-14 sm:top-15 z-30 bg-white/90 backdrop-blur-xl py-3 px-4 sm:px-6 lg:px-10 border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          
          {/* 1. Search Bar */}
          <div className="relative flex-1 w-full flex items-center bg-gray-50/80 hover:bg-white rounded-2xl border border-gray-200/90 shadow-sm focus-within:bg-white focus-within:border-black focus-within:shadow-md transition-all">
            <Search className="w-5 h-5 text-gray-400 ml-4 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full py-3 px-3.5 bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mr-3 p-1 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Controls: [ Custom Categories Dropdown ] & [ Custom Relevance Dropdown ] */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            
            {/* 2. Custom Categories Dropdown */}
            <CustomDropdown
              label="Category"
              options={categories}
              value={selectedCategory}
              onChange={setSelectedCategory}
              align="left"
            />

            {/* 3. Custom Relevance / Sort Dropdown (Right-aligned to prevent overflowing) */}
            <CustomDropdown
              label="Sort"
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              align="right"
            />

          </div>

        </div>
      </div>

      {/* 🛍️ Clean 3-Column Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        <div>
          {loading && !hasProducts ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {Array(6)
                .fill(0)
                .map((_, index) => <ProductSkeleton key={index} />)}
            </div>
          ) : filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
              {filteredAndSortedProducts.map((item) => (
                <div key={item.id} className="relative">
                  <ProductCard
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    price={item.price}
                    offer_price={item.offer_price}
                    label={item.label}
                    is_customizable={item.is_customizable}
                    images={item.image_urls || item.image || []}
                    isLatest={item.is_latest}
                    category={item.category}
                  />
                </div>
              ))}
            </div>
          ) : (
            /* 📦 Empty State */
            <div className="py-20 px-4 text-center bg-white rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto my-10 relative">
              <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4 text-gray-400">
                <PackageOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900">No Products Found</h3>
              <p className="mt-2 text-sm text-gray-500">
                We couldn't find any bags matching your search or filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-black hover:bg-gray-800 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition shadow-md"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProductsPage;
