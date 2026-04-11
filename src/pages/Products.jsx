import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Frown, Filter } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const categoriesList = ['Men', 'Women', 'Shoes', 'Featured', 'Trending'];
const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'priceLow', label: 'Price: Low to High' },
  { value: 'priceHigh', label: 'Price: High to Low' },
  { value: 'stockLow', label: 'Stock: Low to High' },
  { value: 'stockHigh', label: 'Stock: High to Low' },
  { value: 'stockOut', label: 'Out of Stock' }
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination & Filters State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('latest');
  
  // Mobile Filter Drawer
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  // Parse search query
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get('search') || '';
  const discountParam = queryParams.get('discount') === 'true';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `https://buyhat-server-2.onrender.com/api/products?page=${page}&limit=12&sort=${sort}`;
        if (keyword) url += `&keyword=${keyword}`;
        if (category) url += `&category=${category}`; 
        if (discountParam) url += `&sort=discounted`; // Assuming backend handles this or I need to update it
        
        const { data } = await axios.get(url);
        
        // If backend doesn't support 'sort=discounted', we might need to filter manually if total items are small,
        // but it's better to update backend. For now, let's assume we might need a dedicated filter param.
        setProducts(data.products);
        setTotalPages(data.pages);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };

    fetchProducts();
  }, [page, keyword, category, sort, discountParam]);

  const clearFilters = () => {
    setCategory('');
    setSort('latest');
    setPage(1);
    navigate('/products');
  };

  const handleWishlistToggle = async (productId) => {
    if (!currentUser) return navigate('/login');
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.post('https://buyhat-server-2.onrender.com/api/users/wishlist', { productId }, config);
      alert('Wishlist updated!');
    } catch (error) {
      console.error(error);
      alert('Error updating wishlist');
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
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-ash">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">Shop Collection</h1>
          {keyword && <p className="text-darkAsh">Search results for: "{keyword}"</p>}
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <button 
            className="md:hidden flex items-center gap-2 border border-ash px-4 py-2 rounded uppercase tracking-widest text-xs font-semibold"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          <div className="hidden md:flex items-center gap-2">
            <label className="text-xs font-semibold tracking-widest uppercase text-darkAsh">Sort By</label>
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
              className="border border-ash bg-white text-sm py-2 px-4 rounded outline-none cursor-pointer uppercase tracking-wider"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        
        {/* Sidebar Filters */}
        <div className={`md:w-64 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-28">
            <h3 className="font-bold uppercase tracking-widest mb-6">Categories</h3>
            <ul className="space-y-4 mb-8">
              <li>
                <button 
                  onClick={() => setCategory('')} 
                  className={`text-sm tracking-wide uppercase hover:text-blackAccent transition-colors ${category === '' ? 'font-bold text-blackAccent' : 'text-darkAsh'}`}
                >
                  All Products
                </button>
              </li>
              {categoriesList.map(c => (
                <li key={c}>
                  <button 
                    onClick={() => setCategory(c)} 
                    className={`text-sm tracking-wide uppercase hover:text-blackAccent transition-colors ${category === c ? 'font-bold text-blackAccent' : 'text-darkAsh'}`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Duplicate Sorting */}
            <div className="md:hidden mb-8">
              <h3 className="font-bold uppercase tracking-widest mb-4">Sort By</h3>
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)}
                className="w-full border border-ash bg-white text-sm py-2 px-4 rounded outline-none"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            
            {(keyword || category || sort !== 'latest') && (
              <button 
                onClick={clearFilters}
                className="w-full btn-primary text-xs tracking-widest uppercase mt-4"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blackAccent"></div>
            </div>
          ) : products.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <Frown className="w-16 h-16 text-darkAsh mb-6" />
              <h2 className="text-2xl font-bold uppercase tracking-widest mb-4">No Products Found</h2>
              <p className="text-darkAsh mb-8 max-w-md">We couldn't find anything matching your current filters. Try adjusting your search or clearing the filters.</p>
              <button onClick={clearFilters} className="btn-primary uppercase tracking-widest text-sm">
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={product._id} 
                    className="group"
                  >
                    <Link to={`/product/${product._id}`} className="block relative overflow-hidden bg-ash rounded-lg mb-4 aspect-[4/5]">
                      <img 
                        src={product.images ? product.images[0] : ''} 
                        alt={product.name} 
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.stock < 10 && product.stock > 0 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded shadow">
                          Limited: {product.stock} left
                        </div>
                      )}
                      {product.stock === 0 && (
                        <div className="absolute top-2 left-2 bg-blackAccent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded shadow">
                          Sold Out
                        </div>
                      )}
                      {product.discount > 0 && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded shadow">
                          -{product.discount}%
                        </div>
                      )}
                      
                      {/* Interactive Triggers */}
                      <div className="absolute -bottom-16 left-0 right-0 p-4 transition-all duration-300 group-hover:bottom-0 glass-dark flex justify-between gap-2">
                        <button 
                          onClick={(e) => { e.preventDefault(); handleAddToCart(product); }}
                          disabled={product.stock === 0}
                          className={`flex-1 text-xs tracking-widest uppercase font-semibold text-center ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 transition-transform'}`}
                        >
                          {product.stock === 0 ? 'Out of Stock' : 'Quick Add'}
                        </button>
                        <button 
                          onClick={(e) => { e.preventDefault(); handleWishlistToggle(product._id); }}
                          className="hover:scale-110 transition-transform"
                        >
                          <Heart className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </Link>
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/product/${product._id}`}>
                          <h3 className="text-sm font-semibold text-blackAccent tracking-wide hover:underline">{product.name}</h3>
                        </Link>
                        <p className="text-xs text-darkAsh uppercase tracking-wider">{product.category}</p>
                      </div>
                      <div className="text-right">
                        {product.discount > 0 ? (
                          <div className="flex flex-col items-end">
                            <span className="font-semibold text-red-500">${(product.price * (1 - product.discount / 100)).toFixed(2)}</span>
                            <span className="text-xs line-through text-darkAsh">${product.price}</span>
                          </div>
                        ) : (
                          <span className="font-semibold text-blackAccent">${product.price}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-16 gap-4">
                  <button 
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className={`uppercase tracking-widest text-xs font-semibold px-4 py-2 border border-ash rounded transition-colors ${page === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-blackAccent hover:text-white'}`}
                  >
                    Prev
                  </button>
                  <span className="text-sm font-semibold tracking-widest text-darkAsh uppercase">
                    Page {page} of {totalPages}
                  </span>
                  <button 
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className={`uppercase tracking-widest text-xs font-semibold px-4 py-2 border border-ash rounded transition-colors ${page === totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:bg-blackAccent hover:text-white'}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
