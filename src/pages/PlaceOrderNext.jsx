import Button from '../components/Buttons';
import React, { useContext, useState } from 'react';

import { isMobile } from 'react-device-detect';
import { OrderContext } from '../context/OrderContext';
import { CartContext } from '../context/CartContext';
import { useNetWorkCalls } from '../components/Network';
import { useNavigate } from 'react-router-dom';

const PlaceOrderNext = () => {
  const rupees = "₹";
  const userCart = JSON.parse(sessionStorage.getItem('userCart')) || [];
  const { addOrder } = useContext(OrderContext);
  const { setCartCount } = useContext(CartContext);
  const { NetWorkCalls } = useNetWorkCalls();
  const navigateTo = useNavigate();

  const totalAmount = userCart.reduce((sum, p) => sum + (p.total_price || 0), 0);

  // 🌀 Loading and State
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'COD' or 'RAZORPAY'

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    setIsLoading(true);
    const isScriptLoaded = await loadRazorpayScript();
    
    if (!isScriptLoaded) {
        alert("Failed to load Razorpay SDK. Are you online?");
        setIsLoading(false);
        return;
    }

    try {
        // 1. Create order on backend
        const orderData = await NetWorkCalls({ method: 'post', path: '/order/razorpay/create' });
        
        if (!orderData || !orderData.id) {
            alert("Failed to initiate payment. Please try again.");
            setIsLoading(false);
            return;
        }

        // 2. Setup Razorpay options
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID || "dummy_key_id", 
            amount: orderData.amount,
            currency: orderData.currency,
            name: "Sling Bag Store",
            description: "Test Transaction",
            order_id: orderData.id,
            handler: async function (response) {
                // 3. Verify Payment Signature
                setIsLoading(true);
                const verificationData = {
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature
                };
                
                try {
                    const verifyRes = await NetWorkCalls({ 
                        method: 'post', 
                        path: '/order/razorpay/verify', 
                        data: verificationData 
                    });

                    if (verifyRes) {
                        setCartCount(0);
                        navigateTo('/orders');
                    } else {
                        alert("Payment verification failed!");
                    }
                } catch (e) {
                    console.error("Verification error:", e);
                    alert("Payment verification failed!");
                } finally {
                    setIsLoading(false);
                }
            },
            prefill: {
                name: "Test User",
                email: "test.user@example.com",
                contact: "9999999999"
            },
            theme: {
                color: "#000000"
            }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.on('payment.failed', function (response){
            alert("Payment failed! Reason: " + response.error.description);
        });
        paymentObject.open();

    } catch (e) {
        console.error("Razorpay initiation error:", e);
        alert("Could not start payment process.");
    } finally {
        setIsLoading(false); // Modal takes over, UI is free
    }
  };

  const handleConfirmOrder = async () => {
    if (paymentMethod === 'RAZORPAY') {
        await handleRazorpayPayment();
        return;
    }

    // Default COD flow
    setIsLoading(true);
    try {
      const res = await addOrder();
      if (res) {
          navigateTo('/orders');
      }
    } catch (error) {
      console.error("Order failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="w-full flex justify-center p-4 max-sm:mt-15 mb-20">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg border border-gray-300 my-6 p-6">
          <h2 className="text-2xl font-bold text-black mb-4 text-center">Order Summary</h2>

          {/* Products List */}
          <div className="space-y-4">
            {userCart.map((product) => (
              <div key={product.product_id} className="flex justify-between items-center border-b border-gray-200 pb-4">
                <div className="flex items-center gap-4">
                  <img src={product.image_urls[0]} alt={product.title} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <p className="font-semibold text-black">{product.title}</p>
                    <p className="text-gray-600">Quantity: {product.quantity}</p>
                  </div>
                </div>
                <div className="text-black font-semibold">
                  ₹{product.total_price}
                </div>
              </div>
            ))}
          </div>

          {/* Total Amount */}
          <div className="mt-6 border-t pt-4 flex justify-between items-center">
            <span className="text-lg font-bold text-black">Total Amount</span>
            <span className="text-lg font-bold text-black">{rupees} {totalAmount}</span>
          </div>

          {/* Payment Method Selection */}
          <div className="mt-6 border-t pt-4">
            <h3 className="text-md font-bold text-black mb-3">Payment Method</h3>
            <div className="space-y-3">
                <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition ${paymentMethod === 'COD' ? 'border-black bg-gray-50' : 'border-gray-200'}`}>
                    <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="COD" 
                        checked={paymentMethod === 'COD'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-black focus:ring-black accent-black"
                    />
                    <span className="ml-3 font-medium text-gray-800">Cash on Delivery (COD)</span>
                </label>
                <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition ${paymentMethod === 'RAZORPAY' ? 'border-black bg-gray-50' : 'border-gray-200'}`}>
                    <div className="flex items-center">
                      <input 
                          type="radio" 
                          name="paymentMethod" 
                          value="RAZORPAY" 
                          checked={paymentMethod === 'RAZORPAY'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4 text-black focus:ring-black accent-black"
                      />
                      <div className="ml-3">
                          <span className="font-medium text-gray-800 block">Razorpay Secure</span>
                          <span className="text-xs text-gray-500 block">Credit Card, UPI, NetBanking</span>
                      </div>
                    </div>
                    <img src="/icons/razorpay-logo-dark.svg" alt="Razorpay" className="h-6" />
                </label>
            </div>
          </div>

          {/* Booking Date */}
          <div className="mt-6 text-gray-700 text-sm">
            <p><span className="font-medium">Booking Date:</span> {new Date().toLocaleDateString()}</p>
          </div>

          {/* Confirm Order Button */}
          <div className="mt-6 flex justify-center">
            <Button
              text={
                isLoading ? (
                  <span className="flex justify-center items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  paymentMethod === 'RAZORPAY' ? `Pay ₹${totalAmount}` : "Confirm Order"
                )
              }
              disabled={isLoading}
              className={`rounded-lg text-white p-2 w-full text-center transition-all duration-200 py-3 ${
                isLoading ? 'bg-gray-500 cursor-not-allowed' : 'bg-black hover:bg-gray-800'
              }`}
              onClick={handleConfirmOrder}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderNext;
