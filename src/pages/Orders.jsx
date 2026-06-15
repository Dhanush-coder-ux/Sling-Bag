import Title from '../components/Title';

import React, { useContext, useEffect, useState } from 'react';
import { isMobile } from 'react-device-detect';
import { OrderContext } from '../context/OrderContext';
import { NavLink } from 'react-router-dom';
import TrackOrderModal from '../components/TrackOrderModal';

const Orders = () => {
  const rupees = "₹";
  const { getOrders, userOrders } = useContext(OrderContext);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    await getOrders();
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
<div className="bg-gray-50 min-h-screen max-sm:mb-20 mb-10">


  <div className="mt-6 mx-10 max-sm:mx-4 max-sm:mt-16">
    <div className="flex justify-between items-center mb-8">
        <Title
        text1="My"
        text2="Orders"
        text1ClassName="font-bold text-3xl"
        text2ClassName="font-bold text-black"
        divClassName="mb-0"
        />
        <button 
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-800 rounded-full text-sm font-medium transition disabled:opacity-50"
        >
            <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
        </button>
    </div>

    {loading ? (
      /* Skeleton unchanged */
      <div className="flex flex-col gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 animate-pulse shadow"
          >
            <div className="flex gap-4">
              <div className="w-32 h-32 bg-gray-300 rounded-xl"></div>
              <div className="flex-1 space-y-3">
                <div className="h-5 w-40 bg-gray-300 rounded"></div>
                <div className="h-4 w-32 bg-gray-300 rounded"></div>
                <div className="h-4 w-24 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : userOrders.length > 0 ? (
      userOrders.map((order, orderIndex) => (
        <div
          key={orderIndex}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8"
        >
          {/* Order Header */}
          <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
            <p className="text-sm text-gray-500">
              Order Date: <span className="font-medium text-gray-800">
                {order.datetime.slice(0, 10)}
              </span>
            </p>

            <span className="px-4 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
              {order.status}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Products */}
            <div className="flex flex-wrap gap-6">
              {order.products.map((item, index) => (
                <NavLink
                  to={`/product/${item.product_id}`}
                  key={index}
                  className="group"
                >
                  <div className="bg-gray-50 p-4 rounded-xl w-56 shadow-sm hover:shadow-md transition">
                    <img
                      src={item.image_urls[0]}
                      alt={item.title}
                      className="w-full h-40 object-cover rounded-lg group-hover:scale-105 transition-transform"
                    />
                    <h3 className="font-semibold mt-3 text-sm truncate">
                      {item.title}
                    </h3>
                    <div className="text-xs text-gray-500 mt-2 space-y-1">
                      <p>Qty: {item.quantity}</p>
                      <p>Price: ₹{item.price}</p>
                      <p className="font-semibold text-gray-800">
                        Total: ₹{item.total_price}
                      </p>
                    </div>
                  </div>
                </NavLink>
              ))}
            </div>

            {/* Order Info */}
            <div className="flex flex-col justify-between text-sm text-gray-700 w-full lg:w-80">
              <div className="space-y-3">
                <p>
                  <span className="font-semibold">Delivery Address:</span>
                  <br />
                  {order.address}
                </p>
                <p>
                  <span className="font-semibold">Payment:</span> Cash on Delivery
                </p>
              </div>

              <button 
                onClick={() => setSelectedOrder(order)}
                className="mt-6 bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      ))
    ) : (
      <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
        <h2 className="text-2xl font-bold text-black">No Orders Yet</h2>
        <p className="mt-2">Looks like you haven’t placed any orders.</p>
      </div>
    )}
  </div>

  <TrackOrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
</div>

  );
};

export default Orders;
