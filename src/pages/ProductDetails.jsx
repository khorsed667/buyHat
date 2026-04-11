import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  
  // Review States
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  const [activeImage, setActiveImage] = useState(0);
  const sizes = ['S', 'M', 'L', 'XL'];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`https://buyhat-server-2.onrender.com/api/products/${id}`);
        setProduct(data);
        
        // Recently Viewed items logic
        let savedRecent = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        savedRecent = savedRecent.filter(p => p._id !== data._id);
        savedRecent.unshift({ 
          _id: data._id, 
          name: data.name, 
          images: data.images, 
          price: data.price, 
          category: data.category 
        });
        if (savedRecent.length > 5) savedRecent.pop();
        localStorage.setItem('recentlyViewed', JSON.stringify(savedRecent));
        setRecentlyViewed(savedRecent);

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleWishlistToggle = async () => {
    if (!currentUser) return navigate('/login');
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.post('https://buyhat-server-2.onrender.com/api/users/wishlist', { productId: id }, config);
      alert('Wishlist updated!');
    } catch (error) {
      console.error(error);
      alert('Error updating wishlist');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!currentUser) return navigate('/login');
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.post(`https://buyhat-server-2.onrender.com/api/products/${id}/reviews`, { rating, comment }, config);
      alert('Review submitted!');
      setComment('');
      // Re-fetch product to show new review
      const { data } = await axios.get(`https://buyhat-server-2.onrender.com/api/products/${id}`);
      setProduct(data);
    } catch (error) {
      alert(error.response?.data?.message || 'Error submitting review');
    }
  };

  if (loading) return <div className="h-[80vh] flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent"></div>
  </div>;
  if (!product) return <div className="h-[80vh] flex items-center justify-center">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="text-sm text-darkAsh mb-8 uppercase tracking-widest">
        <Link to="/" className="hover:text-blackAccent">Home</Link> &gt; <Link to={`/products?category=${product.category}`} className="hover:text-blackAccent">{product.category}</Link> &gt; {product.name}
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 mb-20">
        {/* Modern Gallery Section */}
        <div className="mb-10 lg:mb-0 space-y-6">
          <motion.div 
            key={activeImage}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-ash rounded-[2.5rem] overflow-hidden aspect-[4/5] relative shadow-soft border border-ash/50 group"
          >
            <img 
              src={product.images && product.images[activeImage]} 
              alt={product.name} 
              className="object-cover w-full h-full transform transition-transform duration-1000 group-hover:scale-110"
            />
            {product.discount > 0 && (
              <span className="absolute top-6 left-6 bg-blackAccent text-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl">
                -{product.discount}% OFF
              </span>
            )}
          </motion.div>

          {/* Thumbnail Slider */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 px-1">
             {product.images?.map((img, i) => (
               <button 
                key={i}
                onClick={() => setActiveImage(i)}
                className={`min-w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${activeImage === i ? 'border-blackAccent scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
               >
                 <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
               </button>
             ))}
          </div>
        </div>

        {/* Product Info - Sticky */}
        <div className="lg:sticky lg:top-24 h-max">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold tracking-tighter uppercase mb-2">{product.name}</h1>
            <p className="text-darkAsh uppercase tracking-widest text-xs mb-6">{product.category}</p>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl font-semibold text-blackAccent">
                ${product.discount > 0 ? (product.price * (1 - product.discount/100)).toFixed(2) : product.price}
              </span>
              {product.discount > 0 && (
                <span className="text-lg text-darkAsh line-through">
                  ${product.price}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-blackAccent text-blackAccent' : 'text-ash fill-ash'}`} />
                ))}
              </div>
              <span className="text-sm text-darkAsh">({product.numReviews} Reviews)</span>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold tracking-widest uppercase">Select Size</span>
                <button 
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-sm text-darkAsh hover:text-blackAccent underline decoration-ash underline-offset-4"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex gap-4">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 flex items-center justify-center border transition-all duration-300 rounded ${
                      selectedSize === size
                        ? 'bg-blackAccent text-white border-blackAccent shadow-lg'
                        : 'bg-white border-ash hover:border-blackAccent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                className={`flex-1 btn-primary uppercase tracking-widest text-sm shadow-lg ${product.stock === 0 ? 'bg-ash cursor-not-allowed border-ash text-darkAsh' : ''}`}
                disabled={product.stock === 0}
                onClick={() => {
                  const saved = localStorage.getItem('cart');
                  const cart = saved ? JSON.parse(saved) : [];
                  const existItem = cart.find(x => x._id === product._id);
                  if (existItem) {
                    existItem.qty += 1;
                  } else {
                    cart.push({ ...product, qty: 1, image: product.images[0] });
                  }
                  localStorage.setItem('cart', JSON.stringify(cart));
                  window.dispatchEvent(new Event('cartUpdated'));
                  alert("Added to cart!");
                }}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button 
                onClick={handleWishlistToggle}
                className="w-14 h-14 border border-ash flex items-center justify-center hover:border-blackAccent hover:bg-blackAccent hover:text-white transition-all duration-300 rounded shadow-sm"
              >
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {product.stock > 0 && product.stock < 10 && (
              <p className="mt-4 text-red-500 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                Limited Stock: Only {product.stock} items left!
              </p>
            )}

            {/* Static Content Accordions */}
            <div className="mt-12 space-y-4 border-t border-ash pt-8">
              <details className="cursor-pointer group py-2">
                <summary className="font-semibold uppercase tracking-widest text-xs flex justify-between items-center list-none">
                  Shipping & Returns
                  <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                </summary>
                <p className="text-gray-500 mt-4 text-sm leading-relaxed">
                  Enjoy free express shipping on all orders over $150. Returns are accepted within 30 days of delivery for a full refund or exchange.
                </p>
              </details>
              <details className="cursor-pointer group py-2 border-t border-ash">
                <summary className="font-semibold uppercase tracking-widest text-xs flex justify-between items-center list-none">
                  Product Details & Composition
                  <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                </summary>
                <ul className="text-gray-500 mt-4 text-sm leading-relaxed list-disc pl-5 space-y-2">
                  <li>Premium materials ethically sourced</li>
                  <li>Breathable and lightweight construction</li>
                  <li>Reinforced stitching for durability</li>
                  <li>Imported</li>
                </ul>
              </details>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-20 border-t border-ash pt-20">
        <h2 className="text-2xl font-bold uppercase tracking-tighter mb-10">Customer Reviews</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Review Stats */}
          <div className="bg-gray-50 p-8 rounded-2xl h-max">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold mb-2">{product.rating.toFixed(1)}</div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'fill-blackAccent text-blackAccent' : 'text-ash fill-ash'}`} />
                ))}
              </div>
              <p className="text-sm text-darkAsh">Based on {product.numReviews} reviews</p>
            </div>
            
            <form onSubmit={submitReview} className="space-y-4 border-t border-ash pt-8">
              <h3 className="font-bold uppercase tracking-widest text-xs mb-4 text-center">Write a Review</h3>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Rating</label>
                <select 
                  value={rating} 
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full bg-white border border-ash rounded p-3 text-sm focus:border-blackAccent outline-none"
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Fair</option>
                  <option value="1">1 - Poor</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Your Thoughts</label>
                <textarea 
                   value={comment}
                   onChange={(e) => setComment(e.target.value)}
                   required
                   rows="4"
                   className="w-full bg-white border border-ash rounded p-3 text-sm focus:border-blackAccent outline-none resize-none"
                   placeholder="How was your experience with this product?"
                ></textarea>
              </div>
              <button type="submit" className="w-full btn-primary uppercase tracking-widest text-[10px] py-3">Submit Review</button>
            </form>
          </div>

          {/* Review List */}
          <div className="lg:col-span-2 space-y-12">
            {product.reviews.length === 0 ? (
              <p className="text-darkAsh italic">No reviews yet. Be the first to share your thoughts!</p>
            ) : (
              product.reviews.map((rev) => (
                <div key={rev._id} className="border-b border-ash pb-10 last:border-0">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="font-bold uppercase tracking-widest text-sm mb-1">{rev.name}</div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-blackAccent text-blackAccent' : 'text-ash fill-ash'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-darkAsh">{new Date(rev.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Recently Viewed Section */}
      {recentlyViewed.filter(p => p._id !== product._id).length > 0 && (
        <section className="mt-32">
          <h2 className="text-2xl font-bold uppercase tracking-tighter mb-10 text-center">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {recentlyViewed.filter(p => p._id !== product._id).map((item) => (
              <Link key={item._id} to={`/product/${item._id}`} className="group block">
                <div className="bg-ash rounded-xl aspect-square overflow-hidden mb-3 relative">
                  <img src={item.images ? item.images[0] : ''} alt={item.name} className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider truncate mb-1">{item.name}</h3>
                <p className="text-xs text-darkAsh">${item.price}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-white z-[110] rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
               <div className="p-8 flex justify-between items-center border-b border-ash">
                  <h3 className="text-xl font-black uppercase tracking-tighter">Size Guide</h3>
                  <button onClick={() => setIsSizeGuideOpen(false)} className="p-2 hover:bg-ash rounded-full transition-colors">
                     <X className="w-6 h-6" />
                  </button>
               </div>
               <div className="p-8 bg-ash/10">
                  <div className="bg-white p-4 rounded-2xl shadow-inner flex items-center justify-center">
                    <img src="/size.webp" alt="Size Guide" className="max-w-full h-auto rounded-lg shadow-sm" />
                  </div>
                  <p className="text-center text-[10px] font-bold uppercase tracking-widest text-darkAsh mt-6">
                    Measurements are in cm. Please allow 1-2cm variance.
                  </p>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetails;
