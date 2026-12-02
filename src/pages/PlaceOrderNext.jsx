import React, { useContext, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { CartContext } from '../context/CartContext';
import { useNetWorkCalls } from '../components/Network';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { ShieldCheck, CreditCard, Lock, ArrowRight, Loader2, CheckCircle2, Truck } from 'lucide-react';

const PlaceOrderNext = () => {
  const rupees = "₹";
  const userCart = JSON.parse(sessionStorage.getItem('userCart')) || [];
  const { userAddress } = useContext(OrderContext);
  const { setCartCount } = useContext(CartContext);
  const { NetWorkCalls } = useNetWorkCalls();
  const navigateTo = useNavigate();

  const totalAmount = userCart.reduce((sum, p) => sum + (p.total_price || 0), 0);

  // Loading and State
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const loadPaymentScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleOnlinePayment = async () => {
    if (userCart.length === 0) {
      setErrorMessage("Your cart is empty. Please add items to checkout.");
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    const isScriptLoaded = await loadPaymentScript();
    if (!isScriptLoaded) {
      setErrorMessage("Failed to load secure payment gateway. Please check your internet connection.");
      setIsLoading(false);
      return;
    }

    try {
      // 1. Create order on backend
      const orderData = await NetWorkCalls({ method: 'post', path: '/order/razorpay/create' });

      if (!orderData || !orderData.id) {
        setErrorMessage("Failed to initiate payment session. Please try again.");
        setIsLoading(false);
        return;
      }

      const userName = Cookies.get('user_name') || 'Valued Customer';
      const userMobile = userAddress?.mobile_number || '9999999999';

      // 2. Setup gateway options
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_live_TLbrm3BUYhH79i";

      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Sling Bag Studio",
        description: `Payment for ${userCart.length} handcrafted item(s)`,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200",
        order_id: orderData.id,
        handler: async function (response) {
          // 3. Verify Payment Signature on backend
          setIsLoading(true);
          const verificationData = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          };

          try {
            const verifyRes = await NetWorkCalls({
              method: 'post',
              path: '/order/razorpay/verify',
              data: verificationData,
            });

            if (verifyRes) {
              setCartCount(0);
              sessionStorage.removeItem('userCart');
              navigateTo('/orders');
            } else {
              setErrorMessage("Payment verification failed! Please contact support.");
            }
          } catch (e) {
            console.error("Verification error:", e);
            setErrorMessage("Payment verification error. If amount was debited, your order will be processed shortly.");
          } finally {
            setIsLoading(false);
          }
        },
        prefill: {
          name: userName,
          contact: userMobile,
        },
        theme: {
          color: "#0f172a",
        },
        modal: {
          ondismiss: function () {
            setIsLoading(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on('payment.failed', function (response) {
        console.error("Payment error: ", response.error);
        setErrorMessage(`Payment could not be completed: ${response.error.description || 'Transaction cancelled.'}`);
        setIsLoading(false);
      });
      paymentObject.open();

    } catch (e) {
      console.error("Payment initiation error:", e);
      setErrorMessage("Could not connect to payment gateway. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] py-10 px-4 flex justify-center items-center bg-gray-50/50 max-sm:mb-20">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-3xl border border-gray-100 p-6 sm:p-8 my-4">
        
        {/* Step Indicator */}
        <div className="text-center mb-6">
          <span className="text-[11px] uppercase tracking-widest font-extrabold text-gray-400">Step 2 of 2</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight mt-1">Review & Payment</h2>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Products List */}
        <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
          {userCart.map((product) => (
            <div key={product.product_id} className="flex justify-between items-center p-3 rounded-2xl bg-gray-50/70 border border-gray-100">
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <img
                  src={product.image_urls?.[0]}
                  alt={product.title}
                  className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-gray-200 flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-xs truncate">{product.title}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Qty: {product.quantity} × ₹{product.price}</p>
                </div>
              </div>
              <div className="text-gray-950 font-black text-sm flex-shrink-0">
                ₹{product.total_price}
              </div>
            </div>
          ))}
        </div>

        {/* 🌟 Refined Total Payable Card (Light Luxury Aesthetic) */}
        <div className="mt-5 p-4 rounded-2xl bg-gray-50 border border-gray-200/80 flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block">Total Payable</span>
            <span className="text-2xl font-black text-gray-950 tracking-tight">{rupees}{Number(totalAmount).toLocaleString()}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-3 py-1 rounded-full font-bold">
            <Truck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Free Express Delivery</span>
          </span>
        </div>

        {/* 💳 Refined Payment Method Card (Light Minimalist) */}
        <div className="mt-5">
          <h3 className="text-[11px] uppercase tracking-wider font-extrabold text-gray-400 mb-2">Payment Method</h3>
          
          <div className="p-3.5 border border-gray-200 bg-white rounded-2xl flex items-center justify-between shadow-sm hover:border-gray-300 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200 text-gray-800 flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-gray-950 text-xs sm:text-sm">Pay Online</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">Instant</span>
                </div>
                <span className="text-[11px] text-gray-500 block mt-0.5 font-medium">UPI, Debit / Credit Cards, NetBanking, Wallets</span>
              </div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 ml-2" />
          </div>
        </div>

        {/* ⚡ Sleek Pay Online Button */}
        <div className="mt-6">
          <button
            type="button"
            onClick={handleOnlinePayment}
            disabled={isLoading || userCart.length === 0}
            className="w-full flex items-center justify-center gap-2.5 bg-black hover:bg-gray-800 text-white font-extrabold py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Processing Secure Payment...</span>
              </>
            ) : (
              <>
                <span>Pay Online {rupees}{Number(totalAmount).toLocaleString()}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-gray-400 font-medium">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>256-bit Encrypted & Secure Checkout</span>
        </div>

      </div>
    </div>
  );
};

export default PlaceOrderNext;
