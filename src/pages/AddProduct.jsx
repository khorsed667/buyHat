import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Package, ArrowLeft, Image as ImageIcon, Save, Tag, DollarSign, Box, Percent } from 'lucide-react';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Men',
    price: '',
    stock: '',
    discount: 0
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const categories = ['Men', 'Women', 'Shoes', 'Featured', 'Trending'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    
    // Create previews
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) return alert('Please upload at least one image');
    
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      images.forEach(image => data.append('images', image));

      const config = { 
        headers: { 
          Authorization: `Bearer ${currentUser.firebaseUid}` 
        } 
      };
      
      await axios.post('https://buyhat-server-2.onrender.com/api/products', data, config);
      alert('Product created successfully!');
      navigate('/admin/products');
    } catch (error) {
       console.error(error);
      alert(error.response?.data?.message || 'Error creating product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-10 flex items-center gap-4">
        <Link to="/admin/products" className="w-10 h-10 rounded-full border border-ash flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase">Add New Product</h1>
          <p className="text-darkAsh text-xs uppercase tracking-widest font-semibold mt-1">Expansion of the collection</p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-ash rounded-[2.5rem] p-8 md:p-12 shadow-soft"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Essential Info */}
            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-darkAsh border-b border-ash pb-4 mb-6 flex items-center gap-2">
                 <Package className="w-4 h-4" /> Essential Details
               </h3>
               
               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Product Name</label>
                  <input 
                    required 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Premium Leather Sneakers"
                    className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold"
                  />
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Category</label>
                  <div className="relative">
                    <select 
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold appearance-none"
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <Tag className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh pointer-events-none" />
                  </div>
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Description</label>
                  <textarea 
                    required 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Describe the aesthetic and materials..."
                    className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold resize-none"
                  ></textarea>
               </div>
            </div>

            {/* Right Column: Inventory & Media */}
            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-darkAsh border-b border-ash pb-4 mb-6 flex items-center gap-2">
                 <DollarSign className="w-4 h-4" /> Inventory & Media
               </h3>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Base Price</label>
                    <div className="relative">
                      <input 
                        required 
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                      />
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Discount %</label>
                    <div className="relative">
                      <input 
                        type="number"
                        name="discount"
                        value={formData.discount}
                        onChange={handleChange}
                        placeholder="0"
                        className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                      />
                      <Percent className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                    </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Stock Quantity</label>
                    <div className="relative">
                      <input 
                        required 
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        placeholder="e.g. 50"
                        className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                      />
                      <Box className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                    </div>
                  </div>
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1">Product Images (Min 1)</label>
                  <label className="flex flex-col items-center justify-center w-full h-32 bg-ash/20 border-2 border-dashed border-ash rounded-2xl cursor-pointer hover:bg-ash/30 transition-all group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-8 h-8 text-darkAsh group-hover:text-blackAccent transition-colors" />
                      <p className="pt-2 text-[10px] font-black uppercase tracking-tighter text-darkAsh">Select multiple images</p>
                    </div>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleImageChange} />
                  </label>
                  
                  {previews.length > 0 && (
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
                      {previews.map((src, i) => (
                        <div key={i} className="min-w-20 w-20 h-20 bg-ash rounded-xl overflow-hidden border border-ash">
                           <img src={src} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
               </div>

               <div className="pt-4">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-center">Seller Identity (Read-only)</label>
                  <input 
                    readOnly
                    value={currentUser?.email || ''}
                    className="w-full bg-ash/10 border border-ash/20 rounded-2xl py-3 px-6 text-center text-[10px] font-bold text-darkAsh outline-none cursor-not-allowed"
                  />
               </div>
            </div>
          </div>

          <div className="pt-8 border-t border-ash flex justify-end">
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full md:w-auto px-12 py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><Save className="w-5 h-5" /> Launch Product</>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddProduct;
