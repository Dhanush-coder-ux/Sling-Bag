import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TrackOrderModal = ({ order, onClose }) => {
    if (!order) return null;

    // Define the linear progress flow
    const steps = [
        { id: 'order placed', label: 'Order Placed' },
        { id: 'shipped', label: 'Shipped' },
        { id: 'out for delivery', label: 'Out for Delivery' },
        { id: 'delivered', label: 'Delivered' }
    ];

    const currentStatus = order.status?.toLowerCase() || 'waiting';
    const isCanceled = currentStatus === 'canceled';
    
    // Determine the active step index
    let activeIndex = -1;
    if (!isCanceled) {
        if (currentStatus === 'waiting' || currentStatus === 'order placed') activeIndex = 0;
        else if (currentStatus === 'shipped') activeIndex = 1;
        else if (currentStatus === 'out for delivery') activeIndex = 2;
        else if (currentStatus === 'delivered') activeIndex = 3;
    }

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-2xl w-full relative overflow-hidden"
                >
                    {/* Close button */}
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">
                        Track Order
                    </h2>

                    <div className="mb-8 bg-gray-50 p-4 rounded-xl flex flex-wrap justify-between gap-4">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Order Date</p>
                            <p className="text-sm font-medium text-gray-900">{order.datetime?.slice(0, 10)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Items</p>
                            <p className="text-sm font-medium text-gray-900">{order.products?.length || 0} Item(s)</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Amount</p>
                            <p className="text-sm font-bold text-gray-900">
                                ₹{order.products?.reduce((acc, item) => acc + item.total_price, 0)}
                            </p>
                        </div>
                    </div>

                    {isCanceled ? (
                        <div className="bg-red-50 text-red-700 p-6 rounded-xl text-center border border-red-100">
                            <svg className="w-12 h-12 mx-auto mb-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h3 className="text-lg font-bold">Order Canceled</h3>
                            <p className="text-sm mt-1">This order has been canceled and will not be delivered.</p>
                        </div>
                    ) : (
                        <div className="relative pt-6 pb-2">
                            {/* Progress Line */}
                            <div className="absolute top-[45px] left-0 w-full h-1 bg-gray-200 rounded-full z-0"></div>
                            
                            {/* Active Progress Line */}
                            <div 
                                className="absolute top-[45px] left-0 h-1 bg-black rounded-full z-0 transition-all duration-500"
                                style={{ width: activeIndex >= 0 ? `${(activeIndex / (steps.length - 1)) * 100}%` : '0%' }}
                            ></div>

                            <div className="flex justify-between relative z-10">
                                {steps.map((step, index) => {
                                    const isActive = index <= activeIndex;
                                    const isCurrent = index === activeIndex;
                                    return (
                                        <div key={step.id} className="flex flex-col items-center w-1/4">
                                            <div 
                                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-4 transition-colors duration-300 ${
                                                    isActive 
                                                        ? 'bg-black border-black text-white' 
                                                        : 'bg-white border-gray-200 text-gray-400'
                                                } ${isCurrent ? 'ring-4 ring-gray-100' : ''}`}
                                            >
                                                {isActive ? (
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : (
                                                    index + 1
                                                )}
                                            </div>
                                            <p className={`mt-3 text-xs md:text-sm font-semibold text-center ${isActive ? 'text-black' : 'text-gray-400'}`}>
                                                {step.label}
                                            </p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default TrackOrderModal;
