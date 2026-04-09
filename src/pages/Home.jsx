import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products?limit=8');
        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blackAccent text-white min-h-[70vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-5xl md:text-7xl font-sans font-bold tracking-tighter uppercase mb-6"
          >
            Elevate Your <br /> Everyday.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className="text-darkAsh text-lg max-w-2xl mx-auto mb-10 font-light"
          >
            Discover the new standard of minimalist luxury. Uncompromising quality meets striking design.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/search" className="bg-white text-blackAccent font-semibold px-8 py-4 rounded shadow hover:bg-ash transition-all tracking-widest text-sm uppercase">
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-12 text-center text-blackAccent">Featured Products</h2>
        {loading ? (
          <div className="flex justify-center"><div className="animate-pulse flex space-x-4">Loading...</div></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product._id} className="group cursor-pointer">
                <div className="relative overflow-hidden bg-ash aspect-square rounded-lg mb-4">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Sliding up Add To Cart Button */}
                  <div className="absolute -bottom-16 left-0 right-0 p-4 transition-all duration-300 group-hover:bottom-0 glass-dark flex justify-center">
                    <button className="text-sm tracking-widest uppercase font-semibold">Quick Add</button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-semibold text-blackAccent">{product.name}</h3>
                    <p className="text-xs text-darkAsh uppercase tracking-wider">{product.category}</p>
                  </div>
                  <span className="font-semibold text-blackAccent">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Categories Banner */}
      <section className="bg-ash py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-12 rounded-2xl flex flex-col justify-center items-start shadow-soft">
              <h3 className="text-3xl font-bold uppercase mb-4">Men's Collection</h3>
              <p className="text-darkAsh mb-8">Performance and style engineered for the modern man.</p>
              <Link to="/search?category=Men" className="btn-primary text-xs tracking-widest overflow-hidden">
                Shop Men
              </Link>
            </div>
            <div className="bg-blackAccent text-white p-12 rounded-2xl flex flex-col justify-center items-start shadow-soft">
              <h3 className="text-3xl font-bold uppercase mb-4">Women's Collection</h3>
              <p className="text-darkAsh mb-8">Elegance meets functionality in our newest arrivals.</p>
              <Link to="/search?category=Women" className="bg-white text-blackAccent hover:bg-ash px-6 py-3 font-semibold rounded transition-all text-xs tracking-widest uppercase">
                Shop Women
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
