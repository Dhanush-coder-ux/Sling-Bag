import React, { useContext, useEffect, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { LoginContext } from '../context/LoginContext';
import { NavLink } from 'react-router-dom';
import TrackOrderModal from '../components/TrackOrderModal';
import { 
  Banknote, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  MapPin, 
  Phone, 
  Navigation, 
  RefreshCw, 
  PackageOpen, 
  Calendar,
  ArrowRight,
  ShieldCheck,
  Loader2
} from 'lucide-react';

const Orders = () => {
  const rupees = "₹";
  const { getOrders, userOrders } = useContext(OrderContext);
  const { isLoggedIn, login, loginLoading } = useContext(LoginContext);
  const hasOrders = Boolean(userOrders && userOrders.length > 0);
  const [loading, setLoading] = useState(!hasOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async (showSpinner = false) => {
    if (!isLoggedIn) return;
    if (showSpinner || !hasOrders) {
      setLoading(true);
    }
    await getOrders();
    setLoading(false);
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders(false);
    } else {
      setLoading(false);
    }
  }, [isLoggedIn]);

  const renderStatusBadge = (status) => {
    const s = String(status || '').toUpperCase();
    if (s.includes('DELIVERED')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Delivered</span>
        </span>
      );
    }
    if (s.includes('SHIPPED')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
          <Truck className="w-3.5 h-3.5 text-blue-600" />
          <span>Shipped</span>
        </span>
      );
    }
    if (s.includes('CANCEL')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
          <XCircle className="w-3.5 h-3.5 text-rose-600" />
          <span>Cancelled</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        <span>Processing</span>
      </span>
    );
  };

  return (
    <div className="bg-gray-50/50 min-h-screen py-8 px-4 sm:px-8 max-sm:mb-20 mb-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">My Orders</h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Review your purchase history and track ongoing shipments in real-time.
            </p>
          </div>

          {isLoggedIn && (
            <button 
              type="button"
              onClick={() => fetchOrders(true)}
              disabled={loading}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-800 rounded-2xl text-xs font-bold transition disabled:opacity-50 active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-black' : ''}`} />
              <span>Refresh Orders</span>
            </button>
          )}
        </div>

        {/* 🔒 1. Unauthenticated State */}
        {!isLoggedIn ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto my-6">
            <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-800 mb-4 border border-gray-100">
              <ShieldCheck className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">Sign In Required</h2>
            <p className="mt-2 text-sm text-gray-500 max-w-sm leading-relaxed">
              Please sign in to your account to view your past orders, active shipments, and live tracking.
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
        ) : loading && !hasOrders ? (
          <div className="flex flex-col gap-6">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 sm:p-8 animate-pulse shadow-sm border border-gray-100"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-2xl flex-shrink-0"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-44 bg-gray-200 rounded-lg"></div>
                    <div className="h-3 w-32 bg-gray-200 rounded"></div>
                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : userOrders && userOrders.length > 0 ? (
          <div className="space-y-6">
            {userOrders.map((order, orderIndex) => {
              const isRazorpay = String(order.payment_method || '').toLowerCase().includes('razorpay');
              const orderTotal = (order.products || []).reduce((sum, item) => sum + (item.total_price || (item.price * item.quantity) || 0), 0);

              return (
                <div
                  key={orderIndex}
                  className="bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 p-6 sm:p-8"
                >
                  {/* Order Top Bar */}
                  <div className="flex flex-wrap items-center justify-between pb-4 border-b border-gray-100 gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs uppercase font-extrabold tracking-wider text-gray-400">
                        Order #{order.id || (orderIndex + 1)}
                      </span>
                      <span className="text-gray-200">•</span>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>
                          {order.datetime
                            ? new Date(order.datetime).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
                            : 'Recent'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {/* Payment Method Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                        isRazorpay 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      }`}>
                        {isRazorpay ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Paid</span>
                          </>
                        ) : (
                          <>
                            <Banknote className="w-3.5 h-3.5 text-purple-600" />
                            <span>Cash on Delivery</span>
                          </>
                        )}
                      </span>

                      {/* Status Badge with Real Icon */}
                      {renderStatusBadge(order.status)}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col lg:flex-row gap-8">
                    {/* Products Grid */}
                    <div className="flex-1 space-y-4">
                      {order.products && order.products.map((item, index) => (
                        <NavLink
                          to={`/product/${item.product_id}`}
                          key={index}
                          className="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100 group"
                        >
                          <img
                            src={item.image_urls?.[0]}
                            alt={item.title}
                            className="w-20 h-20 object-contain rounded-2xl bg-gray-50 p-1 border border-gray-100 flex-shrink-0 group-hover:scale-105 transition-transform"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-950 text-sm truncate group-hover:text-indigo-600 transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Quantity: <span className="font-bold text-gray-800">{item.quantity}</span> × ₹{item.price}
                            </p>
                            <p className="text-sm font-black text-gray-950 mt-1">
                              ₹{(item.total_price || (item.price * item.quantity)).toLocaleString()}
                            </p>
                          </div>
                        </NavLink>
                      ))}
                    </div>

                    {/* Order Details Column */}
                    <div className="lg:w-80 bg-gray-50/70 rounded-3xl p-5 sm:p-6 border border-gray-100 flex flex-col justify-between">
                      <div className="space-y-4 text-xs text-gray-600">
                        <div>
                          <div className="flex items-center gap-1.5 text-gray-400 font-bold uppercase tracking-wider mb-1.5">
                            <MapPin className="w-3.5 h-3.5 text-gray-500" />
                            <span>Shipping Address</span>
                          </div>
                          <p className="font-medium text-gray-800 leading-relaxed">{order.address || 'Address on file'}</p>
                          {order.mobile_number && (
                            <div className="flex items-center gap-1.5 text-gray-500 mt-2 font-medium">
                              <Phone className="w-3 h-3" />
                              <span>{order.mobile_number}</span>
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-gray-200/60 flex justify-between items-center text-sm">
                          <span className="font-bold text-gray-900">Total Order Amount</span>
                          <span className="font-black text-black text-base">{rupees}{orderTotal.toLocaleString()}</span>
                        </div>
                      </div>

                      <button 
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="mt-6 w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 rounded-2xl hover:bg-gray-800 transition shadow-md text-xs uppercase tracking-wider active:scale-98"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Live Tracking</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white rounded-3xl border border-gray-100 shadow-sm mt-4">
            <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-400 mb-4">
              <PackageOpen className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-950">No Orders Placed Yet</h2>
            <p className="mt-2 text-sm text-gray-500 max-w-sm">
              Explore our luxury collection of handcrafted sling bags and place your first order today.
            </p>
            <NavLink
              to="/collections"
              className="mt-6 inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition shadow-md hover:scale-105"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>
        )}
      </div>

      <TrackOrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
};

export default Orders;
