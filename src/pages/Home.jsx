import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newDrops, setNewDrops] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const sliderRef = useRef(null);
  const reviewSliderRef = useRef(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const [featuredRes, latestRes, saleRes] = await Promise.all([
          axios.get('https://buyhat-server-2.onrender.com/api/products?limit=8&sort=random'), // Mock random for featured
          axios.get('https://buyhat-server-2.onrender.com/api/products?limit=8&sort=latest'),
          axios.get('https://buyhat-server-2.onrender.com/api/products?limit=20') // Fetch more to filter for sale
        ]);

        setFeaturedProducts(featuredRes.data.products);
        setNewDrops(latestRes.data.products);
        
        // Filter for sale products manually if backend doesn't support sale filtering directly yet
        const discounted = saleRes.data.products.filter(p => p.discount > 0).slice(0, 8);
        setSaleProducts(discounted);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching home data:', error);
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  const scrollSlider = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = ref.current.offsetWidth * 0.8;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const reviews = [
    { id: 1, image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop', user: 'Mark R.', comment: 'Exceeded my expectations in quality.' },
    { id: 2, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop', user: 'Sarah J.', comment: 'The minimalist aesthetic I was looking for.' },
    { id: 3, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop', user: 'Alex P.', comment: 'Striking design and premium materials.' },
    { id: 4, image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2071&auto=format&fit=crop', user: 'David W.', comment: 'Finally, a brand that cares about details.' }
  ];

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-ash border-t-blackAccent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-blackAccent text-white min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=2080&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
           />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black uppercase tracking-[0.5em] text-darkAsh mb-6 block"
          >
            Sustainable Luxury redefined
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase mb-8 leading-[0.8]"
          >
            UNCOMPROMISING <br /> QUALITY.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/products" className="inline-block bg-white text-blackAccent font-black px-12 py-5 rounded-full shadow-2xl hover:bg-ash transition-all tracking-[0.2em] text-[10px] uppercase">
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* New Drops Slider Section */}
      <section className="py-24 bg-ash/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.8]">New Drops</h2>
            <p className="text-darkAsh text-[10px] font-black uppercase tracking-[0.4em] mt-6">The latest architectural experiments</p>
          </div>
          <div className="flex gap-3">
             <button onClick={() => scrollSlider(sliderRef, 'left')} className="w-14 h-14 rounded-full border border-darkAsh/20 flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all bg-white shadow-sm">
                <ChevronLeft className="w-6 h-6" />
             </button>
             <button onClick={() => scrollSlider(sliderRef, 'right')} className="w-14 h-14 rounded-full border border-darkAsh/20 flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all bg-white shadow-sm">
                <ChevronRight className="w-6 h-6" />
             </button>
          </div>
        </div>
        
        <div 
          ref={sliderRef}
          className="flex overflow-x-auto gap-6 px-4 md:px-8 lg:px-[10%] no-scrollbar snap-x pb-8"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {newDrops.map((product) => (
            <div key={product._id} className="min-w-[85%] sm:min-w-[45%] md:min-w-[30%] lg:min-w-[31%] xl:min-w-[31.5%] snap-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">Featured</h2>
          <p className="text-darkAsh text-[10px] font-black uppercase tracking-widest mt-4">Curated for excellence</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
          {featuredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link 
            to="/products?sort=featured"
            className="text-[10px] font-black uppercase tracking-[.3em] border-b-2 border-blackAccent pb-2 hover:text-darkAsh hover:border-darkAsh transition-all"
          >
            Show More Collections +
          </Link>
        </div>
      </section>

      {/* Sale Section */}
      <section className="bg-blackAccent text-white py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
              <div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none text-white">Seasonal Sale</h2>
                <p className="text-darkAsh text-[10px] font-black uppercase tracking-widest mt-4">Limited availability items</p>
              </div>
              <Link to="/products?discount=true" className="text-[10px] font-black uppercase tracking-widest bg-white text-blackAccent px-8 py-4 rounded-full">
                View All Sale
              </Link>
           </div>

           <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
              {saleProducts.slice(0, 8).map((product) => (
                <div key={product._id} className="invert-card">
                   <ProductCard product={product} />
                </div>
              ))}
           </div>

           <div className="mt-20 text-center">
             <Link 
              to="/products?discount=true"
              className="text-[10px] font-black uppercase tracking-[.3em] border-b-2 border-white pb-2 hover:text-darkAsh hover:border-darkAsh transition-all"
             >
               Explore All Deals +
             </Link>
           </div>
        </div>
      </section>

      {/* Reviews Section: Voice of BuyHut */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-24">
              <Quote className="w-12 h-12 mx-auto mb-8 text-ash" />
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">Voices of BuyHut</h2>
              <p className="text-darkAsh text-[10px] font-black uppercase tracking-widest mt-4">Real stories from our global collective</p>
           </div>

           <div 
              ref={reviewSliderRef}
              className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-6 no-scrollbar snap-x pb-4"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {reviews.map((review) => (
                <motion.div 
                  key={review.id}
                  whileHover={{ y: -10 }}
                  className="min-w-[85%] md:min-w-[45%] lg:min-w-full bg-ash/20 rounded-[2.5rem] overflow-hidden group shadow-soft snap-center"
                >
                   <div className="aspect-square overflow-hidden mb-8">
                      <img src={review.image} alt="User Review" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                   </div>
                   <div className="px-10 pb-10 text-center">
                      <div className="flex justify-center gap-1 mb-4">
                         {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-blackAccent" />)}
                      </div>
                      <p className="text-sm font-semibold italic mb-4 leading-relaxed tracking-tight">"{review.comment}"</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-darkAsh">— {review.user}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Footer Newsletter Placeholder */}
      <section className="py-32 border-t border-ash">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h3 className="text-2xl font-black tracking-widest uppercase mb-4">The Weekly Drop</h3>
           <p className="text-darkAsh text-sm mb-12">Be the first to know about secret collections and design insights.</p>
           <div className="flex flex-col md:flex-row gap-4">
              <input type="email" placeholder="YOUR@EMAIL.COM" className="flex-1 bg-ash/30 border-transparent focus:border-blackAccent focus:bg-white rounded-full py-4 px-8 outline-none text-xs font-black uppercase tracking-widest transition-all" />
              <button className="bg-blackAccent text-white font-black px-12 py-4 rounded-full uppercase tracking-widest text-xs">Join Now</button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
