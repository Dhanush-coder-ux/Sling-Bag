import React, { useState, useContext, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { Plus, Minus } from 'lucide-react';

export const Counter = ({ productId, productCurQuantity, className = "" }) => {
  const { addToCart, removeToCart } = useContext(CartContext);
  const [prodCurCount, setProdCurCount] = useState(productCurQuantity || 0);

  useEffect(() => {
    setProdCurCount(productCurQuantity || 0);
  }, [productCurQuantity]);

  const addToCartFunc = () => {
    addToCart({ productId: productId, ProductCurCartCount: prodCurCount });
    setProdCurCount((prev) => prev + 1);
  };

  const removeToCartFunc = () => {
    if (prodCurCount > 0) {
      removeToCart({ productId: productId, ProductCurCartCount: prodCurCount });
      setProdCurCount((prev) => prev - 1);
    }
  };

  return (
    <div className={`flex items-center gap-1.5 bg-gray-100/90 rounded-2xl p-1.5 border border-gray-200/60 shadow-inner ${className}`}>
      <button
        type="button"
        onClick={removeToCartFunc}
        disabled={prodCurCount <= 0}
        className="w-8 h-8 rounded-xl bg-white hover:bg-black hover:text-white flex items-center justify-center text-gray-700 transition shadow-sm active:scale-90 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-gray-700 disabled:cursor-not-allowed"
        title="Decrease quantity"
        aria-label="Decrease quantity"
      >
        <Minus className="w-4 h-4" />
      </button>

      <span className="px-3 text-sm font-black text-gray-950 select-none min-w-[28px] text-center">
        {prodCurCount}
      </span>

      <button
        type="button"
        onClick={addToCartFunc}
        className="w-8 h-8 rounded-xl bg-white hover:bg-black hover:text-white flex items-center justify-center text-gray-700 transition shadow-sm active:scale-90"
        title="Increase quantity"
        aria-label="Increase quantity"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
