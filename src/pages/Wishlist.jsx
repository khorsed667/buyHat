import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Trash2, HeartCrack } from 'lucide-react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  const fetchWishlist = async () => {
    if (!currentUser) return;
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      const { data } = await axios.get('https://buyhat-server-2.onrender.com/api/users/wishlist', config);
      setWishlist(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [currentUser]);

  const toggleWishlist = async (productId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.post('https://buyhat-server-2.onrender.com/api/users/wishlist', { productId }, config);
      // Remove it from the local state UI instantly
      setWishlist(wishlist.filter(item => item._id !== productId));
    } catch (error) {
      console.error(error);
      alert('Failed to update wishlist');
    }
  };

  const handleAddToCart = (product) => {
    if (product.stock === 0) return;
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existItem = currentCart.find(x => x._id === product._id);
    let newCart;
    if (existItem) {
      newCart = currentCart.map(x => x._id === existItem._id ? { ...existItem, qty: existItem.qty + 1 } : x);
    } else {
      newCart = [...currentCart, { ...product, qty: 1, image: product.images ? product.images[0] : '' }];
    }
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cartUpdated'));
    alert('Added to Cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">My Wishlist</h1>
      <p className="text-darkAsh mb-10">Manage your saved items.</p>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blackAccent"></div>
        </div>
      ) : wishlist.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-2xl border border-ash"
        >
          <HeartCrack className="w-16 h-16 text-darkAsh mb-6" />
          <h2 className="text-2xl font-bold uppercase tracking-widest mb-4">Your Wishlist is Empty</h2>
          <p className="text-darkAsh mb-8 max-w-md">Looks like you haven't saved any items yet. Start exploring our collection and save your favorites here!</p>
          <Link to="/products" className="btn-primary uppercase tracking-widest text-sm">
            Explore Products
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {wishlist.map(product => (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={product._id} 
              className="group"
            >
              <div className="relative overflow-hidden bg-ash rounded-lg mb-4 aspect-[4/5]">
                <Link to={`/product/${product._id}`}>
                  <img 
                    src={product.images ? product.images[0] : ''} 
                    alt={product.name} 
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                {product.stock === 0 && (
                  <div className="absolute top-2 left-2 bg-blackAccent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded shadow">
                    Sold Out
                  </div>
                )}
                
                <button 
                  onClick={() => toggleWishlist(product._id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow hover:bg-red-50 hover:text-red-500 transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="absolute -bottom-16 left-0 right-0 p-4 transition-all duration-300 group-hover:bottom-0 glass-dark flex justify-center">
                  <button 
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                    className={`w-full text-xs tracking-widest uppercase font-semibold text-center ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 transition-transform'}`}
                  >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <Link to={`/product/${product._id}`}>
                    <h3 className="text-sm font-semibold text-blackAccent tracking-wide hover:underline">{product.name}</h3>
                  </Link>
                  <p className="text-xs text-darkAsh uppercase tracking-wider">{product.category}</p>
                </div>
                <span className="font-semibold text-blackAccent">${product.price.toFixed(2)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
