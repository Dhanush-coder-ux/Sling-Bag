import { NavLink } from "react-router-dom";
import { Trash2, ShoppingBag, Plus } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export const ProductCard = ({ id, title, description, price, images, isLatest = true }) => {
    const rupees = "₹";

    return (
        <NavLink to={`/product/${id}`} className="group block h-full">
            <div className="relative h-full flex flex-col w-full overflow-hidden rounded-[2rem] bg-white transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 border border-gray-100">
                
                {/* Image Container with Zoom Effect */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
                    <img 
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        src={images[0]} 
                        alt={title} 
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Latest Badge */}
                    {isLatest && (
                        <div className="absolute top-4 left-4">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-white/90 text-black backdrop-blur-md shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                                New
                            </span>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                    <div className="mb-auto">
                        <h5 className="text-lg font-extrabold text-gray-900 line-clamp-1 group-hover:text-black transition-colors">
                            {title}
                        </h5>
                        <p className="text-sm text-gray-500 line-clamp-2 mt-2 leading-relaxed font-medium">
                            {description}
                        </p>
                    </div>

                    <div className="flex items-end justify-between mt-6">
                        <span className="text-2xl font-black text-gray-900 tracking-tight">
                            {rupees}{price.toLocaleString()}
                        </span>
                        
                        {/* Animated Quick Action */}
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-black group-hover:bg-black group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                            <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </NavLink>
    );
};

export const CartProductCard = ({ product: { id, title, description, quantity, price, images } }) => {
    const { deleteCartProduct } = useContext(CartContext);

    return (
        <div className="group relative flex w-full flex-row items-center gap-4 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:shadow-md hover:border-gray-200">
            
            {/* Image Thumbnail */}
            <NavLink to={`/product/${id}`} className="shrink-0 relative h-24 w-24 overflow-hidden rounded-lg bg-gray-100">
                <img 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={images[0]} 
                    alt={title} 
                />
            </NavLink>

            {/* Content Info */}
            <div className="flex flex-1 flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                    <div>
                        <h5 className="text-base font-bold text-gray-900 line-clamp-1">{title}</h5>
                        <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{description}</p>
                    </div>
                    
                    {/* Delete Button - Top Right for easy access */}
                    <button 
                        onClick={() => deleteCartProduct({ productId: id })}
                        className="rounded-full p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        aria-label="Remove item"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-500">Qty:</span>
                        <span className="rounded-md bg-gray-100 px-2 py-0.5 text-sm font-semibold text-gray-900">
                            {quantity}
                        </span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">₹ {price.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};