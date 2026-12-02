import React, { useContext, useEffect, useState, useRef } from 'react';
import { OrderContext } from '../context/OrderContext';
import { CartContext } from '../context/CartContext';
import { useNetWorkCalls } from '../components/Network';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { 
  MapPin, 
  LocateFixed, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Compass, 
  CreditCard, 
  Lock, 
  Truck, 
  Edit3, 
  ShoppingBag 
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';

// 🗺️ Fix standard Leaflet marker icons in Vite/React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom Luxury Map Pin
const customPinIcon = L.divIcon({
  className: 'custom-map-pin',
  html: `
    <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
      <div style="position: absolute; width: 36px; height: 36px; background: rgba(0,0,0,0.15); border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
      <div style="position: relative; background: #000; color: #fff; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(0,0,0,0.3); border: 2px solid #fff;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

const PlaceOrder = () => {
  const rupees = "₹";
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStep = searchParams.get('step') === '2' ? 2 : 1;
  const setStep = (stepNumber) => {
    setSearchParams({ step: String(stepNumber) });
  };

  const { addOrderAddress, getOrderAddress, userAddress, setUserAddress } = useContext(OrderContext);
  const { setCartCount } = useContext(CartContext);
  const { NetWorkCalls } = useNetWorkCalls();
  const navigateTo = useNavigate();

  const userCart = JSON.parse(sessionStorage.getItem('userCart')) || [];
  const totalAmount = userCart.reduce((sum, p) => sum + (p.total_price || (p.price * p.quantity) || 0), 0);

  // States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [pickedLocationName, setPickedLocationName] = useState("");
  const [mapCenter, setMapCenter] = useState([9.9252, 78.1198]); // Default center (Madurai, Tamil Nadu)
  const [storeSettings, setStoreSettings] = useState(null);
  
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    getOrderAddress({ setIsSubmitting });
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:8000/settings");
        if (res?.data) {
          setStoreSettings(res.data);
        }
      } catch (e) {
        console.error("Error fetching settings in place order:", e);
      }
    };
    fetchSettings();
  }, []);

  const freeThreshold = storeSettings?.free_delivery_above ?? 999;
  const standardDelivery = storeSettings?.delivery_charge ?? 0;
  const isFreeDelivery = totalAmount >= freeThreshold || standardDelivery === 0;
  const deliveryCharge = isFreeDelivery ? 0 : standardDelivery;
  const grandPayable = totalAmount + deliveryCharge;

  // 🌍 Reverse Geocode with OpenStreetMap Nominatim API
  const reverseGeocode = async (lat, lng) => {
    setIsGeocoding(true);
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
      );
      if (res && res.data) {
        const addr = res.data.address || {};
        const displayName = res.data.display_name || "";
        setPickedLocationName(displayName);

        const street = addr.road || addr.suburb || addr.neighbourhood || addr.residential || addr.building || addr.pedestrian || "";
        const city = addr.city || addr.town || addr.village || addr.county || addr.state_district || "";
        const state = addr.state || addr.province || "";
        const zipcode = addr.postcode || "";
        const country = addr.country || "India";

        setUserAddress((prev) => ({
          ...prev,
          street: street || prev.street,
          city: city || prev.city,
          state: state || prev.state,
          zipcode: zipcode || prev.zipcode,
          country: country || prev.country,
        }));
      }
    } catch (err) {
      console.error("Nominatim Reverse Geocoding Error:", err);
    } finally {
      setIsGeocoding(false);
    }
  };

  // 📍 Initialize Leaflet Map on Step 1
  useEffect(() => {
    if (currentStep !== 1 || !mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: mapCenter,
        zoom: 14,
        zoomControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      const marker = L.marker(mapCenter, {
        icon: customPinIcon,
        draggable: true,
      }).addTo(map);

      marker.on('dragend', (e) => {
        const position = e.target.getLatLng();
        setMapCenter([position.lat, position.lng]);
        reverseGeocode(position.lat, position.lng);
      });

      map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        marker.setLatLng([lat, lng]);
        setMapCenter([lat, lng]);
        reverseGeocode(lat, lng);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [currentStep]);

  const updateMapMarker = (lat, lng, zoom = 16) => {
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.setView([lat, lng], zoom, { animate: true });
      markerRef.current.setLatLng([lat, lng]);
      setMapCenter([lat, lng]);
    }
  };

  // 🛰️ Auto-Detect Current GPS Location
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        updateMapMarker(latitude, longitude, 17);
        reverseGeocode(latitude, longitude);
        setIsDetecting(false);
      },
      (err) => {
        console.error("GPS Detection error:", err);
        setIsDetecting(false);
        alert("Could not detect location. Please select your location directly on the map.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const onInputChange = (e) => {
    setUserAddress({
      ...userAddress,
      [e.target.name]: e.target.value,
    });
  };

  // Move from Step 1 to Step 2
  const handleProceedToPayment = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!userAddress.street || !userAddress.city || !userAddress.state || !userAddress.zipcode || !userAddress.mobile_number) {
      alert("Please fill in all shipping details before proceeding.");
      return;
    }

    setIsSubmitting(true);
    try {
      const joinedAddress = `${userAddress.street}, ${userAddress.city}, ${userAddress.state}, ${userAddress.zipcode}, ${userAddress.country}`;
      await NetWorkCalls({
        method: 'post',
        path: '/user/address',
        data: { address: joinedAddress, mobile_number: userAddress.mobile_number }
      });
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Address save error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 💳 Online Payment Handler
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
      setPaymentError("Your cart is empty. Please add items to checkout.");
      return;
    }

    setIsPaying(true);
    setPaymentError('');

    const isScriptLoaded = await loadPaymentScript();
    if (!isScriptLoaded) {
      setPaymentError("Failed to load secure payment gateway. Please check your internet connection.");
      setIsPaying(false);
      return;
    }

    try {
      const orderData = await NetWorkCalls({ method: 'post', path: '/order/razorpay/create' });
      if (!orderData || !orderData.id) {
        setPaymentError("Failed to initiate payment session. Please try again.");
        setIsPaying(false);
        return;
      }

      const userName = Cookies.get('user_name') || 'Valued Customer';
      const userMobile = userAddress?.mobile_number || '9999999999';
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
          setIsPaying(true);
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
              setPaymentError("Payment verification failed! Please contact support.");
            }
          } catch (e) {
            console.error("Verification error:", e);
            setPaymentError("Payment verification error. If amount was debited, your order will be processed shortly.");
          } finally {
            setIsPaying(false);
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
            setIsPaying(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on('payment.failed', function (response) {
        console.error("Payment error: ", response.error);
        setPaymentError(`Payment could not be completed: ${response.error.description || 'Transaction cancelled.'}`);
        setIsPaying(false);
      });
      paymentObject.open();

    } catch (e) {
      console.error("Payment initiation error:", e);
      setPaymentError("Could not connect to payment gateway. Please try again.");
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-6 pb-40 px-4 sm:px-6 lg:px-8 max-sm:mb-20 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* 🧭 Interactive Stepper Bar */}
        <div className="sticky top-14 sm:top-16 z-30 py-2.5 mb-8 flex items-center justify-center">
          <div className="flex items-center justify-center gap-3 sm:gap-6 bg-white/90 backdrop-blur-md p-1.5 sm:px-4 sm:py-2 rounded-full border border-gray-200/80 shadow-sm transition-all">
          
          {/* Step 1 Pill */}
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentStep === 1
                ? 'bg-black text-white shadow-md scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
              currentStep === 1 ? 'bg-white text-black' : 'bg-gray-100 text-gray-700'
            }`}>
              1
            </span>
            <span>Delivery Address</span>
          </button>

          {/* Stepper Divider Line */}
          <div className="h-[2px] w-8 sm:w-12 bg-gray-200 rounded-full" />

          {/* Step 2 Pill */}
          <button
            type="button"
            onClick={() => {
              if (userAddress.street && userAddress.city) {
                setStep(2);
              }
            }}
            disabled={!userAddress.street || !userAddress.city}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentStep === 2
                ? 'bg-black text-white shadow-md scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
              currentStep === 2 ? 'bg-white text-black' : 'bg-gray-100 text-gray-700'
            }`}>
              2
            </span>
            <span>Review & Payment</span>
          </button>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* 📍 STEP 1: DELIVERY ADDRESS                                               */}
        {/* ========================================================================= */}
        {currentStep === 1 && (
          <div>
            <div className="text-center max-w-xl mx-auto mb-6">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">Delivery Address</h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Choose your destination on the map or click auto-detect to automatically fill your address.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* 🗺️ Map Canvas (7 Cols) */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/90 shadow-sm p-4 sm:p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-gray-700" />
                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      OpenStreetMap Location Picker
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={isDetecting}
                    className="inline-flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition active:scale-95 disabled:opacity-75"
                  >
                    {isDetecting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Detecting...</span>
                      </>
                    ) : (
                      <>
                        <LocateFixed className="w-3.5 h-3.5 text-amber-400" />
                        <span>Detect My Location</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-gray-200 z-10">
                  <div ref={mapContainerRef} className="w-full h-full" />

                  <div className="absolute top-3 left-3 z-[400] bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-200/80 shadow-md flex items-center gap-2 pointer-events-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-bold text-gray-800">
                      Click or drag pin to select
                    </span>
                  </div>

                  {isGeocoding && (
                    <div className="absolute bottom-3 left-3 z-[400] bg-black/85 text-white px-3.5 py-2 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-bold backdrop-blur-sm">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      <span>Fetching Address Details...</span>
                    </div>
                  )}
                </div>

                {pickedLocationName && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-700 leading-relaxed font-medium line-clamp-2">
                      <span className="font-bold text-gray-950">Detected: </span>
                      {pickedLocationName}
                    </p>
                  </div>
                )}
              </div>

              {/* 📝 Address Form (5 Cols) */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                  <div>
                    <h3 className="text-base font-black text-gray-950 tracking-tight">Delivery Details</h3>
                    <span className="text-[11px] text-gray-400 font-medium">Auto-filled & fully editable</span>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>

                <form onSubmit={handleProceedToPayment} className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                      Street / Area / Landmark
                    </label>
                    <input
                      name="street"
                      type="text"
                      value={userAddress.street || ''}
                      onChange={onInputChange}
                      placeholder="e.g. 124 North Cross Street"
                      className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                        City / Town
                      </label>
                      <input
                        name="city"
                        value={userAddress.city || ''}
                        onChange={onInputChange}
                        type="text"
                        placeholder="e.g. Madurai"
                        className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                        State
                      </label>
                      <input
                        name="state"
                        value={userAddress.state || ''}
                        onChange={onInputChange}
                        type="text"
                        placeholder="e.g. Tamil Nadu"
                        className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                        Zipcode
                      </label>
                      <input
                        name="zipcode"
                        value={userAddress.zipcode || ''}
                        onChange={onInputChange}
                        type="text"
                        placeholder="e.g. 625022"
                        className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                        Country
                      </label>
                      <input
                        name="country"
                        value={userAddress.country || 'India'}
                        onChange={onInputChange}
                        type="text"
                        placeholder="e.g. India"
                        className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">
                      Contact Mobile Number
                    </label>
                    <input
                      name="mobile_number"
                      value={userAddress.mobile_number || ''}
                      onChange={onInputChange}
                      type="tel"
                      placeholder="e.g. 08248692839"
                      className="bg-gray-50/80 hover:bg-white focus:bg-white text-gray-900 text-xs sm:text-sm font-semibold border border-gray-200 rounded-xl px-3.5 py-3 w-full shadow-inner focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                      required
                    />
                  </div>
                </form>
              </div>

            </div>

            {/* 💳 Step 1 Bottom Bar: Back to Cart & Proceed to Payment */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200/90 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] py-4 px-4 sm:px-8">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
                
                <Link
                  to="/cart"
                  className="flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-black transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Cart</span>
                </Link>

                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  disabled={isSubmitting}
                  className="flex items-center gap-2.5 bg-black hover:bg-gray-800 text-white font-extrabold px-7 sm:px-9 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Address...</span>
                    </>
                  ) : (
                    <>
                      <span>Proceed to Payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 💳 STEP 2: REVIEW & PAYMENT                                               */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <div className="max-w-2xl mx-auto">
            
            {/* 🌟 Centered Title and Subtitle matching Step 1 */}
            <div className="text-center max-w-xl mx-auto mb-6">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">Review & Payment</h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Verify your order items, delivery destination, and complete payment securely.
              </p>
            </div>

            {paymentError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                <span>{paymentError}</span>
              </div>
            )}

            <div className="space-y-4">
              
              {/* 📍 Confirmed Delivery Address Card */}
              <div className="bg-white rounded-3xl p-5 border border-gray-200/90 shadow-sm flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block">
                      Deliver To
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-gray-950 mt-0.5 leading-relaxed">
                      {userAddress.street}, {userAddress.city}, {userAddress.state} - {userAddress.zipcode}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 font-medium">
                      Phone: <span className="font-bold text-gray-800">{userAddress.mobile_number}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-black bg-gray-50 hover:bg-gray-100 border border-gray-200 px-3.5 py-2 rounded-full transition flex-shrink-0 shadow-sm hover:scale-105 active:scale-95"
                >
                  <Edit3 className="w-3.5 h-3.5 text-gray-500" />
                  <span>Edit Address</span>
                </button>
              </div>

              {/* 🛍️ Ordered Items Breakdown */}
              <div className="bg-white rounded-3xl p-5 border border-gray-200/90 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-gray-400">
                    Order Items ({userCart.length})
                  </span>
                  <ShoppingBag className="w-4 h-4 text-gray-400" />
                </div>

                <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                  {userCart.map((product) => (
                    <div key={product.product_id} className="flex justify-between items-center p-2.5 rounded-2xl bg-gray-50/70 border border-gray-100">
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        <img
                          src={product.image_urls?.[0]}
                          alt={product.title}
                          className="w-11 h-11 object-contain rounded-xl bg-white p-1 border border-gray-200 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 text-xs truncate">{product.title}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">Qty: {product.quantity} × ₹{product.price}</p>
                        </div>
                      </div>
                      <div className="text-gray-950 font-black text-xs sm:text-sm flex-shrink-0">
                        ₹{product.total_price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🌟 Total Payable Card */}
              <div className="p-4 rounded-3xl bg-gray-50 border border-gray-200/80 flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block">Total Payable</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-gray-950 tracking-tight">{rupees}{Number(grandPayable).toLocaleString()}</span>
                    {deliveryCharge > 0 && (
                      <span className="text-xs text-gray-500 font-medium">
                        (Bag: ₹{totalAmount.toLocaleString()} + Delivery: ₹{deliveryCharge})
                      </span>
                    )}
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full font-bold ${
                  deliveryCharge === 0
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                    : "bg-gray-100 text-gray-700"
                }`}>
                  <Truck className="w-3.5 h-3.5" />
                  <span>{deliveryCharge === 0 ? "Free Delivery" : `+₹${deliveryCharge} Delivery`}</span>
                </span>
              </div>

              {/* 💳 Payment Method Card */}
              <div className="p-4 border border-gray-200 bg-white rounded-3xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gray-100 border border-gray-200 text-gray-800 flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5" />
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

            {/* 💳 Step 2 Bottom Bar: Back to Address & Pay Online */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200/90 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] py-4 px-4 sm:px-8">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
                
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-black transition py-2 px-3 rounded-full hover:bg-gray-100"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Address</span>
                </button>

                <button
                  type="button"
                  onClick={handleOnlinePayment}
                  disabled={isPaying || userCart.length === 0}
                  className="flex items-center gap-2.5 bg-black hover:bg-gray-800 text-white font-extrabold px-7 sm:px-9 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isPaying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <span>Pay Online {rupees}{Number(grandPayable).toLocaleString()}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default PlaceOrder;
