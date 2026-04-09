import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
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
            src={product.imageUrl} 
            alt={product.name} 
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          {/* Badge for discounts */}
          {product.discount > 0 && (
            <div className="absolute top-4 left-4 bg-blackAccent text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
              -{product.discount}% OFF
            </div>
          )}

          {/* Quick Add Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300">
            <div className="absolute -bottom-16 left-0 right-0 p-4 transition-all duration-500 group-hover:bottom-4 flex justify-center px-6">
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
                    newCart = [...currentCart, { ...product, qty: 1, image: product.imageUrl }];
                  }
                  localStorage.setItem('cart', JSON.stringify(newCart));
                  window.dispatchEvent(new Event('cartUpdated'));
                  alert('Added to Cart!');
                }}
                disabled={product.stock === 0}
                className={`w-full bg-white text-blackAccent font-black text-[10px] tracking-[0.2em] uppercase py-4 rounded-xl shadow-2xl flex items-center justify-center gap-2 hover:bg-blackAccent hover:text-white transition-all transform active:scale-95 ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {product.stock === 0 ? 'Out of Stock' : 'Quick Add'}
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
