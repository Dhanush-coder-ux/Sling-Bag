import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, Star, Trash2, Plus, Minus, Palette, Sparkles, Flame } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const ProductCard = ({ 
    id, 
    title, 
    description, 
    price, 
    offer_price, 
    label, 
    is_customizable, 
    images, 
    isLatest = true, 
    category 
}) => {
    const rupees = "₹";
    const displayImage = images && images.length > 0 ? images[0] : "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop";

    const hasOffer = Boolean(offer_price && Number(offer_price) > 0 && Number(offer_price) < Number(price));
    const discountPercent = hasOffer ? Math.round(((price - offer_price) / price) * 100) : 0;

    return (
        <NavLink to={`/product/${id}`} className="group block h-full select-none">
            <div className="relative h-[445px] flex flex-col w-full overflow-hidden rounded-3xl bg-white transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 border border-gray-200/70 hover:border-gray-300/80">
                
                {/* Fixed-Height Image Container */}
                <div className="relative h-60 w-full overflow-hidden bg-gray-50 flex items-center justify-center p-2">
                    <img 
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" 
                        src={displayImage} 
                        alt={title} 
                        loading="lazy"
                    />
                    
                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-1 pointer-events-none">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {/* Special Highlight Label (e.g. Most Selling) */}
                            {label && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md">
                                    <Flame className="w-3 h-3 fill-current" />
                                    <span>{label}</span>
                                </span>
                            )}

                            {/* New Badge */}
                            {isLatest && !label && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold bg-white/95 text-black backdrop-blur-md shadow-sm border border-black/5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    New
                                </span>
                            )}

                            {/* Customizable Badge */}
                            {is_customizable && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold bg-purple-600 text-white shadow-sm">
                                    <Palette className="w-3 h-3" />
                                    <span>Customizable</span>
                                </span>
                            )}
                        </div>

                        {category && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-black text-white backdrop-blur-md">
                                {category}
                            </span>
                        )}
                    </div>

                    {/* Quick View Pill */}
                    <div className="absolute bottom-3 inset-x-3 flex justify-center opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200">
                        <span className="inline-flex items-center gap-1.5 bg-black text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md">
                            <span>View Details</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                    </div>
                </div>

                {/* Content Details with Uniform Spacing */}
                <div className="flex flex-col flex-1 p-5 justify-between bg-white">
                    <div>
                        {/* Rating Row */}
                        <div className="flex items-center gap-1 text-amber-400 mb-1.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                            ))}
                            <span className="text-[11px] font-bold text-gray-400 ml-1">4.9</span>
                        </div>

                        <h3 className="text-base font-extrabold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors tracking-tight">
                            {title}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed font-normal">
                            {description}
                        </p>
                    </div>

                    {/* Bottom Pricing Row with Offer Price Support */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
                        <div>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 block">Price</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-lg font-black text-gray-900 tracking-tight">
                                    {rupees}{Number(hasOffer ? offer_price : price).toLocaleString()}
                                </span>
                                {hasOffer && (
                                    <>
                                        <span className="text-xs text-gray-400 line-through font-semibold">
                                            {rupees}{Number(price).toLocaleString()}
                                        </span>
                                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded">
                                            {discountPercent}% OFF
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                        
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-800 group-hover:bg-black group-hover:text-white transition-all duration-200 shadow-sm">
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                    </div>
                </div>
            </div>
        </NavLink>
    );
};

export const CartProductCard = ({ product: { id, title, description, quantity, price, offer_price, custom_instruction, images } }) => {
    const { deleteCartProduct, addToCart, removeToCart } = useContext(CartContext);
    const displayImage = images && images.length > 0 ? images[0] : "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop";
    
    const unitPrice = (offer_price && Number(offer_price) > 0) ? Number(offer_price) : Number(price || 0);
    const subtotal = unitPrice * Number(quantity || 1);

    return (
        <div className="group relative flex w-full flex-row items-center gap-4 rounded-3xl border border-gray-200/80 bg-white p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-200">
            
            {/* Image Thumbnail */}
            <NavLink to={`/product/${id}`} className="shrink-0 relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-2xl bg-gray-50 p-2 flex items-center justify-center">
                <img 
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" 
                    src={displayImage} 
                    alt={title} 
                />
            </NavLink>

            {/* Content Info */}
            <div className="flex flex-1 flex-col justify-between py-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0 pr-2">
                        <NavLink to={`/product/${id}`}>
                            <h4 className="text-sm sm:text-base font-bold text-gray-900 line-clamp-1 hover:text-indigo-600 transition-colors">
                                {title}
                            </h4>
                        </NavLink>
                        <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{description}</p>
                        
                        {/* Custom Instruction Display in Cart */}
                        {custom_instruction && (
                            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-purple-50 border border-purple-100 text-purple-900 text-[11px] font-medium">
                                <Palette className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                                <span>Note: <strong className="font-semibold">{custom_instruction}</strong></span>
                            </div>
                        )}
                    </div>
                    
                    {/* Delete Button */}
                    <button 
                        onClick={() => deleteCartProduct({ productId: id })}
                        className="p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 rounded-xl flex-shrink-0"
                        title="Remove from Cart"
                        aria-label="Remove item"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 border-t border-gray-50">
                    {/* Interactive Quantity Stepper */}
                    <div className="flex items-center gap-1.5 bg-gray-100/80 rounded-2xl p-1 border border-gray-200/50 shadow-inner">
                        <button
                            type="button"
                            onClick={() => removeToCart({ productId: id, ProductCurCartCount: quantity })}
                            className="w-7 h-7 rounded-xl bg-white hover:bg-black hover:text-white flex items-center justify-center text-gray-700 transition shadow-sm active:scale-90"
                            title="Decrease quantity"
                        >
                            <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-black text-gray-950 select-none min-w-[22px] text-center">
                            {quantity}
                        </span>
                        <button
                            type="button"
                            onClick={() => addToCart({ productId: id, ProductCurCartCount: quantity })}
                            className="w-7 h-7 rounded-xl bg-white hover:bg-black hover:text-white flex items-center justify-center text-gray-700 transition shadow-sm active:scale-90"
                            title="Increase quantity"
                        >
                            <Plus className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    <div>
                        <span className="text-base sm:text-lg font-black text-gray-950">₹{subtotal.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};