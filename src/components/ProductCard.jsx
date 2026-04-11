import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import placeholderImg from '../assets/placeholder.png';

const ProductCard = ({ product }) => {
  const handleImageError = (e) => {
    e.target.src = placeholderImg;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative overflow-hidden bg-ash aspect-[4/5] rounded-2xl mb-5 shadow-sm">
          <img 
            src={(product.images && product.images[0]) || placeholderImg} 
            alt={product.name} 
            onError={handleImageError}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          {/* Badge for discounts */}
          {product.discount > 0 && (
            <div className="absolute top-5 left-5 bg-blackAccent text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-2xl z-20">
              -{product.discount}% OFF
            </div>
          )}

          {/* Quick Add Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500">
            <div className="absolute -bottom-20 left-0 right-0 p-6 transition-all duration-700 ease-out group-hover:bottom-0 flex justify-center">
              <button 
                onClick={(e) => {
                  e.preventDefault();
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
                  // alert('Added to Cart!');
                }}
                disabled={product.stock === 0}
                className={`w-full max-w-[200px] bg-white text-blackAccent font-black text-[10px] tracking-[0.2em] uppercase py-4 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex items-center justify-center gap-3 hover:bg-blackAccent hover:text-white transition-all transform active:scale-95 ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <ShoppingBag className="w-4 h-4" />
                {product.stock === 0 ? 'Sold Out' : 'Quick Add'}
              </button>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex justify-between items-start px-1">
        <div>
          <Link to={`/product/${product._id}`} className="block">
            <h3 className="text-sm font-bold text-blackAccent tracking-tight hover:text-darkAsh transition-colors">{product.name}</h3>
          </Link>
          <p className="text-[10px] text-darkAsh uppercase tracking-[0.2em] font-semibold mt-1">{product.category}</p>
        </div>
        <div className="text-right">
          {product.discount > 0 ? (
            <div className="flex flex-col items-end">
              <span className="text-sm font-black text-blackAccent">${(product.price * (1 - product.discount / 100)).toFixed(2)}</span>
              <span className="text-[10px] text-darkAsh line-through font-bold">${product.price}</span>
            </div>
          ) : (
            <span className="text-sm font-black text-blackAccent">${product.price}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
