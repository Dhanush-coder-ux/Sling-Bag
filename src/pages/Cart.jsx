import React, { useContext, useEffect, useState } from 'react';
import { CartProductCard } from '../components/ProductCard';
import { CartContext } from '../context/CartContext';
import { LoginContext } from '../context/LoginContext';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, PackageOpen, ShieldCheck, Loader2, Truck, RotateCcw } from 'lucide-react';
import axios from 'axios';
import { backend_url } from '../components/Network';

const Cart = () => {
  const rupees = '₹';
  const { getUserCart, userCart } = useContext(CartContext);
  const { isLoggedIn, login, loginLoading } = useContext(LoginContext);
  const hasCart = Boolean(userCart && userCart.length > 0);
  const [isLoading, setLoading] = useState(!hasCart);
  const [storeSettings, setStoreSettings] = useState(null);
  const navigateTo = useNavigate();

  const totalAmount = userCart.reduce((sum, p) => sum + (p.total_price || (p.price * p.quantity) || 0), 0);
  const totalQuantity = userCart.reduce((sum, p) => sum + (p.quantity || 0), 0);

  // Dynamic delivery charge calculation
  const freeThreshold = storeSettings?.free_delivery_above ?? 999;
  const standardDelivery = storeSettings?.delivery_charge ?? 0;
  const isFreeDelivery = totalAmount >= freeThreshold || standardDelivery === 0;
  const deliveryCharge = isFreeDelivery ? 0 : standardDelivery;
  const grandTotal = totalAmount + deliveryCharge;

  useEffect(() => {
    if (isLoggedIn) {
      getUserCart().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(`${backend_url}/settings`);
        if (res && res.data) {
          setStoreSettings(res.data);
        }
      } catch (e) {
        console.error("Error fetching settings in cart:", e);
      }
    };
    fetchSettings();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/50 pb-36 pt-6 px-4 sm:px-6 lg:px-10 max-sm:mb-20 relative">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Top Left: Cart Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">Cart</h1>
            {isLoggedIn && userCart.length > 0 && (
              <span className="px-3 py-1 rounded-full bg-black text-white text-xs font-bold shadow-sm">
                {totalQuantity} {totalQuantity === 1 ? 'Item' : 'Items'}
              </span>
            )}
          </div>

          <Link
            to="/collections"
            className="text-xs font-bold text-gray-500 hover:text-black transition uppercase tracking-wider"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Unauthenticated State */}
        {!isLoggedIn ? (
          <div className="py-20 px-6 text-center bg-white rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto my-12 relative">
            <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-800 mb-4 mx-auto border border-gray-100">
              <ShieldCheck className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">Sign In Required</h2>
            <p className="mt-2 text-sm text-gray-500 max-w-sm leading-relaxed mx-auto">
              Please sign in to your account to access your bag, saved items, and proceed to checkout.
            </p>
            <button
              type="button"
              onClick={login}
              disabled={loginLoading}
              className="mt-6 inline-flex items-center gap-2.5 bg-black hover:bg-gray-800 text-white font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition shadow-lg hover:scale-105 active:scale-95 disabled:opacity-80"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        ) : isLoading && !hasCart ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
            {[1, 2].map((i) => (
              <div key={i} className="h-32 bg-white rounded-3xl p-4 border border-gray-100 shadow-sm animate-pulse flex items-center gap-4 relative">
                <div className="w-24 h-24 bg-gray-200 rounded-2xl flex-shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4 pt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : userCart.length > 0 ? (
          <>
            {/* Cart Product List */}
            <div
              className={`w-full relative transition-all duration-300 ${
                userCart.length === 1
                  ? 'max-w-3xl mx-auto flex flex-col gap-5'
                  : 'grid grid-cols-1 md:grid-cols-2 gap-5'
              }`}
            >
              {userCart.map((item, idx) => (
                <CartProductCard key={item.product_id || idx} product={item} />
              ))}
            </div>

            {/* Dynamic Store Delivery & Return Policies Banner */}
            <div className="mt-8 max-w-3xl mx-auto bg-white rounded-3xl border border-gray-200/80 p-5 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-900">
                    {isFreeDelivery ? "Free Delivery Eligible" : `Standard Delivery: ₹${deliveryCharge}`}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    {totalAmount < freeThreshold && standardDelivery > 0
                      ? `Add ₹${freeThreshold - totalAmount} more to unlock Free Shipping.`
                      : `Orders above ₹${freeThreshold} ship completely free.`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-900">Return & Refund Guarantee</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    {storeSettings?.return_policy || "7 Days Return & Replacement available."}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Order Summary & Checkout Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200/90 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] py-4 px-4 sm:px-8">
              <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                
                {/* Left: Total Amount */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      Total Payable ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
                    </span>
                    {deliveryCharge > 0 ? (
                      <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        +₹{deliveryCharge} Delivery
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Free Delivery
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                      {rupees}{Number(grandTotal).toLocaleString()}
                    </span>
                    {deliveryCharge > 0 && (
                      <span className="text-xs text-gray-400 font-medium">
                        (Bag: ₹{totalAmount.toLocaleString()})
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Proceed to Checkout Button */}
                <button
                  type="button"
                  onClick={() => navigateTo('/place-order')}
                  className="flex items-center gap-2.5 bg-black hover:bg-gray-800 text-white font-extrabold px-7 sm:px-9 py-3.5 sm:py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>Proceed to Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            </div>
          </>
        ) : (
          /* Empty Cart State */
          <div className="py-20 px-4 text-center bg-white rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto my-12 relative">
            <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-4 text-gray-400">
              <PackageOpen className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900">Your Cart is Empty</h2>
            <p className="mt-2 text-sm text-gray-500">
              Looks like you haven't added any sling bags to your cart yet.
            </p>
            <Link
              to="/collections"
              className="mt-6 inline-flex items-center gap-2 bg-black hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition shadow-md hover:scale-105"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
