import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Edit2, Trash2, Plus, Filter, Search, Tag, Box, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('latest');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  
  const { currentUser } = useAuth();

  const categories = ['Men', 'Women', 'Shoes', 'Featured', 'Trending'];
  const sortOptions = [
    { value: 'latest', label: 'Latest' },
    { value: 'priceLow', label: 'Price: Low' },
    { value: 'priceHigh', label: 'Price: High' },
    { value: 'stockLow', label: 'Stock: Low' },
    { value: 'stockHigh', label: 'Stock: High' },
    { value: 'stockOut', label: 'Out of Stock' }
  ];

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `https://buyhat-server-2.onrender.com/api/products?limit=12&page=${page}&sort=${sort}`;
      if (category) url += `&category=${category}`;
      if (searchTerm) url += `&keyword=${searchTerm}`;
      
      const { data } = await axios.get(url);
      setProducts(data.products);
      setTotalPages(data.pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, category, sort, searchTerm]);

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product? Action cannot be undone.")) {
      try {
        const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
        await axios.delete(`https://buyhat-server-2.onrender.com/api/products/${id}`, config);
        fetchProducts();
      } catch (error) {
        alert(error.response?.data?.message || "Failed to delete product.");
      }
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">Inventory Management</h1>
          <p className="text-darkAsh text-sm uppercase tracking-widest font-semibold">Total Collection: {products.length} Items Displayed</p>
        </div>
        <Link to="/admin/add-product" className="btn-primary flex items-center gap-2 px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform">
          <Plus className="w-4 h-4" /> Add New Item
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-ash/20 border border-ash rounded-3xl p-4 mb-8 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px]">
           <input 
              type="text" 
              placeholder="Filter by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-ash focus:border-blackAccent rounded-full py-2 px-10 outline-none text-sm transition-all"
           />
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-darkAsh w-4 h-4" />
        </div>
        
        <div className="flex items-center gap-2">
           <Filter className="w-4 h-4 text-darkAsh" />
           <select 
             value={category} 
             onChange={(e) => setCategory(e.target.value)}
             className="bg-white border border-ash rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
           >
             <option value="">All Categories</option>
             {categories.map(c => <option key={c} value={c}>{c}</option>)}
           </select>
        </div>

        <div className="flex items-center gap-2">
           <Tag className="w-4 h-4 text-darkAsh" />
           <select 
             value={sort} 
             onChange={(e) => setSort(e.target.value)}
             className="bg-white border border-ash rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
           >
             {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
           </select>
        </div>
      </div>

      <div className="bg-white border border-ash rounded-3xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-ash/30 text-[10px] tracking-[0.2em] uppercase text-darkAsh font-black">
                <th className="p-6">Product Details</th>
                <th className="p-6">Pricing</th>
                <th className="p-6">Stock Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ash/50">
              {loading ? (
                <tr><td colSpan="4" className="p-20 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent mx-auto"></div></td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="4" className="p-20 text-center text-darkAsh italic">Inventory is empty or no matches found.</td></tr>
              ) : (
                <AnimatePresence>
                  {products.map((product, idx) => (
                    <motion.tr 
                      key={product._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: idx * 0.03 }}
                      className="hover:bg-ash/10 transition-colors group"
                    >
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <img src={product.images ? product.images[0] : ''} alt="" className="w-12 h-12 object-cover rounded-xl shadow-sm border border-ash group-hover:scale-110 transition-transform duration-300" />
                          <div>
                            <p className="font-bold text-sm tracking-tight">{product.name}</p>
                            <p className="text-[10px] text-darkAsh uppercase tracking-[0.2em]">{product.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-col">
                           <span className="font-bold text-sm flex items-center gap-1"><DollarSign className="w-3 h-3 text-green-600" /> {product.price.toFixed(2)}</span>
                           {product.discount > 0 && <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Sale -{product.discount}%</span>}
                        </div>
                      </td>
                      <td className="p-6">
                         <div className="flex items-center gap-2">
                            <Box className={`w-4 h-4 ${product.stock < 10 ? 'text-red-500' : 'text-green-500'}`} />
                            <span className={`text-xs font-bold uppercase tracking-widest ${product.stock < 10 ? 'text-red-600' : 'text-green-700'}`}>
                               {product.stock === 0 ? 'Sold Out' : `${product.stock} Units`}
                            </span>
                         </div>
                      </td>
                      <td className="p-6 text-right">
                         <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                            <Link to={`/admin/edit-product/${product._id}`} className="p-2 hover:bg-blackAccent hover:text-white rounded-lg transition-all" title="Edit Item">
                               <Edit2 className="w-4 h-4" />
                            </Link>
                            <button onClick={() => deleteProduct(product._id)} className="p-2 hover:bg-red-500 hover:text-white rounded-lg transition-all" title="Delete Item">
                               <Trash2 className="w-4 h-4" />
                            </button>
                         </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center mt-12 gap-3">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="w-10 h-10 border border-ash rounded-xl flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
          >
            &lt;
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button 
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-10 h-10 rounded-xl font-bold text-xs transition-all ${page === i + 1 ? 'bg-blackAccent text-white shadow-lg' : 'bg-white border border-ash text-darkAsh hover:border-blackAccent'}`}
            >
              {i + 1}
            </button>
          ))}
          <button 
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
            className="w-10 h-10 border border-ash rounded-xl flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
