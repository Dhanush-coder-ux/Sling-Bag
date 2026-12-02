import React, { useContext, useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ProductSlide from '../components/ProductSlide';
import { Counter } from '../components/Counter';
import { ProductContext } from '../context/ProductContext';
import { CartContext } from '../context/CartContext';
import { LoginContext } from '../context/LoginContext';
import { ProductCard } from '../components/ProductCard';
import { 
  Star, 
  ShieldCheck, 
  Truck, 
  RefreshCw, 
  ShoppingBag, 
  ArrowRight, 
  Info, 
  Home, 
  ChevronRight, 
  Flame, 
  Palette, 
  Check, 
  MessageSquare, 
  PenLine, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Loader2 
} from 'lucide-react';
import axios from 'axios';
import { backend_url } from '../components/Network';

const ProductView = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const { products, productInfo, getProductInfo } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { user, isLoggedIn } = useContext(LoginContext);

  const [loading, setLoading] = useState(true);
  const [customInstruction, setCustomInstruction] = useState("");
  const [storeSettings, setStoreSettings] = useState(null);
  const [instructionSaved, setInstructionSaved] = useState(false);

  // Reviews States
  const [reviewsData, setReviewsData] = useState({
    reviews: [],
    total_reviews: 0,
    average_rating: 5.0,
    breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [newReview, setNewReview] = useState({
    rating: 5,
    user_name: "",
    user_email: "",
    comment: ""
  });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [reviewError, setReviewError] = useState("");

  useEffect(() => {
    if (productId) {
      setLoading(true);
      getProductInfo({ productId, setLoading });
      fetchReviews();
      window.scrollTo(0, 0);
    }
  }, [productId]);

  useEffect(() => {
    if (user) {
      setNewReview((prev) => ({
        ...prev,
        user_name: user.name || prev.user_name,
        user_email: user.email || prev.user_email
      }));
    }
  }, [user]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${backend_url}/product/${productId}/reviews`);
      if (res && res.data) {
        setReviewsData(res.data);
      }
    } catch (e) {
      console.error("Error fetching reviews:", e);
    }
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(`${backend_url}/settings`);
        if (res && res.data) {
          setStoreSettings(res.data);
        }
      } catch (e) {
        console.error("Could not fetch store settings:", e);
      }
    };
    fetchSettings();
  }, []);

  const hasOffer = Boolean(
    productInfo?.offer_price &&
    Number(productInfo.offer_price) > 0 &&
    Number(productInfo.offer_price) < Number(productInfo.price)
  );

  const discountPercent = hasOffer
    ? Math.round(((productInfo.price - productInfo.offer_price) / productInfo.price) * 100)
    : 0;

  const handleProceedToCart = async () => {
    if (productInfo?.is_customizable && customInstruction.trim()) {
      await addToCart({
        productId,
        ProductCurCartCount: productInfo.cart_quantity || 0,
        customInstruction: customInstruction.trim()
      });
    }
    navigate('/cart');
  };

  const handleSaveInstruction = async () => {
    if (!customInstruction.trim()) return;
    await addToCart({
      productId,
      ProductCurCartCount: productInfo?.cart_quantity || 0,
      customInstruction: customInstruction.trim()
    });
    setInstructionSaved(true);
    setTimeout(() => setInstructionSaved(false), 2500);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.comment.trim()) {
      setReviewError("Please write your review feedback.");
      return;
    }
    setSubmittingReview(true);
    setReviewError("");
    setReviewSuccess("");

    try {
      const res = await axios.post(`${backend_url}/product/${productId}/review`, {
        rating: Number(newReview.rating),
        user_name: newReview.user_name.trim() || user?.name || "Verified Buyer",
        user_email: newReview.user_email.trim() || user?.email || null,
        comment: newReview.comment.trim()
      });

      if (res.status === 200) {
        setReviewSuccess("Thank you! Your review has been published.");
        setNewReview((prev) => ({ ...prev, comment: "", rating: 5 }));
        setShowReviewForm(false);
        fetchReviews();
        setTimeout(() => setReviewSuccess(""), 4000);
      } else {
        setReviewError("Failed to submit review. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      setReviewError("Failed to submit review. Please check connection.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const recommendedProducts = useMemo(() => {
    if (!productInfo) return [];
    const baseProducts =
      products.filteredProducts?.length > 0
        ? products.filteredProducts
        : products.allProducts;

    if (!Array.isArray(baseProducts) || baseProducts.length === 0) return [];

    const otherProducts = baseProducts.filter(
      (p) => String(p.id) !== String(productId)
    );

    const sameCategory = otherProducts.filter(
      (p) => p.category === productInfo.category
    );

    const others = otherProducts.filter(
      (p) => p.category !== productInfo.category
    );

    return [...sameCategory, ...others].slice(0, 4);
  }, [products, productInfo, productId]);

  return (
    <div className="bg-gray-50/50 min-h-screen py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-sm:mb-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-6 uppercase tracking-wider overflow-x-auto whitespace-nowrap pb-2">
          <Link to="/" className="hover:text-black transition flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link to="/collections" className="hover:text-black transition">
            Collections
          </Link>
          {productInfo?.category && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <Link to={`/collections?category=${productInfo.category}`} className="hover:text-black transition capitalize">
                {productInfo.category}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-900 font-bold truncate max-w-[200px]">
            {loading ? "Loading..." : productInfo?.title}
          </span>
        </nav>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-pulse">
            <div className="h-[450px] bg-gray-200 rounded-3xl w-full"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded-lg w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded-lg w-1/4"></div>
              <div className="h-20 bg-gray-200 rounded-2xl w-full mt-6"></div>
              <div className="h-16 bg-gray-200 rounded-2xl w-full mt-6"></div>
            </div>
          </div>
        ) : Object.keys(productInfo || {}).length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-start">
            
            {/* Left: Product Image Slider */}
            <div className="w-full">
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden p-2 sm:p-4">
                <ProductSlide image={productInfo.image_urls} />
              </div>
            </div>

            {/* Right: Product Details Card */}
            <div className="w-full flex flex-col gap-5">
              
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-5 sm:p-7">
                
                {/* Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black text-white">
                      {productInfo.category || 'Collection'}
                    </span>

                    {/* Most Selling / Best Seller label */}
                    {productInfo.label && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm">
                        <Flame className="w-3 h-3 fill-current" />
                        <span>{productInfo.label}</span>
                      </span>
                    )}

                    {/* Customizable Badge */}
                    {productInfo.is_customizable && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-600 text-white shadow-sm">
                        <Palette className="w-3 h-3" />
                        <span>Customizable Design</span>
                      </span>
                    )}
                  </div>

                  {/* Rating pill with smooth scroll to reviews */}
                  <button
                    type="button"
                    onClick={() => document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-1 text-amber-500 bg-amber-50 hover:bg-amber-100/80 transition px-2.5 py-1 rounded-full border border-amber-200/60 cursor-pointer"
                    title="Click to view reviews"
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-black text-amber-950">
                      {reviewsData.total_reviews > 0 ? reviewsData.average_rating : "5.0"}
                    </span>
                    <span className="text-[10px] text-amber-800 font-bold hidden sm:inline">
                      ({reviewsData.total_reviews} {reviewsData.total_reviews === 1 ? "Review" : "Reviews"})
                    </span>
                  </button>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight mb-3">
                  {productInfo.title}
                </h1>

                {/* Pricing Area with Offer Price */}
                <div className="flex items-baseline gap-3 pb-4 mb-4 border-b border-gray-100">
                  <span className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                    ₹{(hasOffer ? productInfo.offer_price : productInfo.price)?.toLocaleString()}
                  </span>

                  {hasOffer && (
                    <>
                      <span className="text-base sm:text-lg text-gray-400 line-through font-semibold">
                        ₹{productInfo.price?.toLocaleString()}
                      </span>
                      <span className="text-xs font-black text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        {discountPercent}% OFF
                      </span>
                    </>
                  )}

                  <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">
                    {storeSettings?.free_delivery_above
                      ? `Free Shipping Above ₹${storeSettings.free_delivery_above}`
                      : "In Stock & Verified"}
                  </span>
                </div>

                {/* Product Description */}
                <div className="mb-6">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                    <Info className="w-4 h-4 text-gray-500" />
                    <span>Product Details</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                    {productInfo.description}
                  </p>
                </div>

                {/* CUSTOM DESIGN INSTRUCTIONS BOX (If customizable is enabled) */}
                {productInfo.is_customizable && (
                  <div className="mb-6 p-4 rounded-2xl bg-purple-50/70 border border-purple-200/90 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-black text-purple-950 uppercase tracking-wider">
                        <Palette className="w-4 h-4 text-purple-600" />
                        <span>Customized Design Instructions</span>
                      </div>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                        Personalized Order
                      </span>
                    </div>

                    <p className="text-xs text-purple-800 leading-relaxed">
                      Enter your personalized design notes (e.g. custom initials, monogram text, strap adjustment, or color preferences):
                    </p>

                    <div className="relative">
                      <textarea
                        value={customInstruction}
                        onChange={(e) => setCustomInstruction(e.target.value)}
                        placeholder="e.g. Please embroider initials 'SR' in gold on the front strap flap."
                        rows={2}
                        className="w-full bg-white border border-purple-200 rounded-xl p-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-purple-600 shadow-inner"
                      />
                    </div>

                    {customInstruction.trim() && (
                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={handleSaveInstruction}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 hover:text-purple-900 bg-white border border-purple-200 px-3 py-1 rounded-lg shadow-sm transition active:scale-95"
                        >
                          {instructionSaved ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700 font-bold">Saved with Item!</span>
                            </>
                          ) : (
                            <span>Attach to Cart Item</span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Dynamic Value Props / Highlights from Store Settings */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100 mb-6 text-center">
                  <div className="flex flex-col items-center gap-1 p-2 rounded-2xl bg-gray-50 border border-gray-100">
                    <ShieldCheck className="w-4 h-4 text-gray-700" />
                    <span className="text-[10px] font-bold text-gray-800">100% Genuine</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 rounded-2xl bg-gray-50 border border-gray-100">
                    <Truck className="w-4 h-4 text-gray-700" />
                    <span className="text-[10px] font-bold text-gray-800">
                      {storeSettings?.delivery_charge === 0 ? "Free Delivery" : `₹${storeSettings?.delivery_charge || 0} Delivery`}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 rounded-2xl bg-gray-50 border border-gray-100">
                    <RefreshCw className="w-4 h-4 text-gray-700" />
                    <span className="text-[10px] font-bold text-gray-800" title={storeSettings?.return_policy}>
                      Easy Returns
                    </span>
                  </div>
                </div>

                {/* Action Area: Quantity Stepper & Order / Cart CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400 sm:hidden">
                      Quantity
                    </span>
                    <Counter
                      key={productId}
                      productId={productId}
                      productCurQuantity={productInfo.cart_quantity || 0}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleProceedToCart}
                    className="flex-1 flex items-center justify-center gap-2.5 bg-black hover:bg-gray-800 text-white font-extrabold px-6 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Proceed to Cart</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-gray-200/80 shadow-sm p-8">
            <h1 className="font-extrabold text-2xl text-gray-900 mb-2">Product Not Found</h1>
            <p className="text-gray-500 text-sm">We couldn't find the product you're looking for.</p>
            <button
              onClick={() => navigate('/collections')}
              className="mt-6 px-6 py-2.5 bg-black text-white text-xs uppercase tracking-wider font-extrabold rounded-full hover:bg-gray-800 transition"
            >
              Return to Collection
            </button>
          </div>
        )}

        {/* 🌟 CUSTOMER REVIEWS & EXPERIENCES SECTION */}
        {!loading && productInfo && (
          <section id="reviews-section" className="mt-16 sm:mt-20 scroll-mt-24">
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-6 sm:p-10 space-y-8">
              
              {/* Reviews Header & Summary */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>Verified Feedback</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                    Customer Reviews
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Real thoughts and ratings from our community of urban explorers.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Big Rating Summary */}
                  <div className="flex items-center gap-3 bg-amber-50/70 border border-amber-200/80 px-5 py-3 rounded-2xl">
                    <div className="text-3xl font-black text-gray-950">
                      {reviewsData.total_reviews > 0 ? reviewsData.average_rating : "5.0"}
                    </div>
                    <div>
                      <div className="flex items-center text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.round(reviewsData.average_rating)
                                ? "fill-current text-amber-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-gray-600 block mt-0.5">
                        Based on {reviewsData.total_reviews} {reviewsData.total_reviews === 1 ? "review" : "reviews"}
                      </span>
                    </div>
                  </div>

                  {/* Write a Review Button */}
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="flex items-center gap-2 bg-black hover:bg-gray-800 text-white font-extrabold px-5 py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition active:scale-95 shrink-0"
                  >
                    <PenLine className="w-4 h-4" />
                    <span>{showReviewForm ? "Close Form" : "Write a Review"}</span>
                  </button>
                </div>
              </div>

              {/* Review Success / Error Alerts */}
              {reviewSuccess && (
                <div className="flex items-center gap-2.5 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-bold text-emerald-700 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{reviewSuccess}</span>
                </div>
              )}

              {reviewError && (
                <div className="flex items-center gap-2.5 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs font-bold text-rose-700 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{reviewError}</span>
                </div>
              )}

              {/* ✍️ Interactive Review Submission Form */}
              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="bg-gray-50/80 border border-gray-200 rounded-3xl p-6 sm:p-8 space-y-5 animate-fadeIn"
                >
                  <div>
                    <h3 className="text-base font-black text-gray-950 tracking-tight">
                      Leave Your Review
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Share your experience regarding comfort, build quality, zipper durability, and styling.
                    </p>
                  </div>

                  {/* 5-Star Interactive Rating Picker */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Overall Rating <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-white p-2 rounded-2xl border border-gray-200 shadow-sm">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setNewReview({ ...newReview, rating: star })}
                            className="p-1 hover:scale-125 transition-transform"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                (hoverRating || newReview.rating) >= star
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-gray-200"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-extrabold text-gray-700 ml-2">
                        {hoverRating === 5 || (!hoverRating && newReview.rating === 5)
                          ? "5 Stars - Exceptional Carry"
                          : hoverRating === 4 || (!hoverRating && newReview.rating === 4)
                          ? "4 Stars - Great Quality"
                          : hoverRating === 3 || (!hoverRating && newReview.rating === 3)
                          ? "3 Stars - Average"
                          : hoverRating === 2 || (!hoverRating && newReview.rating === 2)
                          ? "2 Stars - Below Expectations"
                          : "1 Star - Poor"}
                      </span>
                    </div>
                  </div>

                  {/* Name and Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.user_name}
                        onChange={(e) => setNewReview({ ...newReview, user_name: e.target.value })}
                        placeholder="e.g. Siva Rajan"
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                        Your Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={newReview.user_email}
                        onChange={(e) => setNewReview({ ...newReview, user_email: e.target.value })}
                        placeholder="e.g. siva@example.com"
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>
                  </div>

                  {/* Comment Textarea */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-1.5">
                      Your Review & Feedback <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      placeholder="How does the sling bag feel? Describe the fit, waterproof material, pockets, and daily convenience..."
                      className="w-full bg-white border border-gray-200 rounded-xl p-4 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-black shadow-inner"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-black transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="flex items-center gap-2 bg-black hover:bg-gray-800 text-white font-extrabold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition active:scale-95 disabled:opacity-75"
                    >
                      {submittingReview ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>Submitting Review...</span>
                        </>
                      ) : (
                        <span>Publish Review</span>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews Feed List */}
              {reviewsData.reviews.length === 0 ? (
                <div className="text-center py-12 bg-gray-50/60 rounded-3xl border border-dashed border-gray-200 p-8">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 text-gray-400 flex items-center justify-center mx-auto mb-3 shadow-sm">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-extrabold text-gray-900 mb-1">
                    Be the First to Review!
                  </h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Share your experience with this bag to help other urban explorers make the right choice.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(true)}
                    className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 transition shadow-sm"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span>Write First Review</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 space-y-4">
                  {reviewsData.reviews.map((rev) => (
                    <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-black text-white font-extrabold text-xs flex items-center justify-center shadow-sm">
                            {(rev.user_name || "U").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-gray-900">{rev.user_name}</span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full border border-emerald-200">
                                <Check className="w-2.5 h-2.5" />
                                Verified Buyer
                              </span>
                            </div>
                            <span className="text-[10px] text-gray-400 font-medium">
                              {rev.datetime ? new Date(rev.datetime).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              }) : "Recently"}
                            </span>
                          </div>
                        </div>

                        {/* Star Rating */}
                        <div className="flex items-center text-amber-400">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= rev.rating ? "fill-current text-amber-400" : "text-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal pl-12">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </section>
        )}

        {/* Similar Products */}
        {!loading && recommendedProducts.length > 0 && (
          <div className="mt-16 sm:mt-24 pt-10 border-t border-gray-200/80">
            <h3 className="text-xl sm:text-2xl font-black text-gray-950 mb-6 tracking-tight">
              You Might Also Like
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  description={item.description}
                  price={item.price}
                  offer_price={item.offer_price}
                  label={item.label}
                  is_customizable={item.is_customizable}
                  images={item.image_urls}
                  isLatest={item.is_latest}
                  category={item.category}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductView;
