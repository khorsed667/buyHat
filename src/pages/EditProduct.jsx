import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Package, ArrowLeft, Image as ImageIcon, Check, Tag, DollarSign, Box, Percent, History } from 'lucide-react';

const EditProduct = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Men',
    price: '',
    stock: '',
    discount: 0
  });
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const categories = ['Men', 'Women', 'Shoes', 'Featured', 'Trending'];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`https://buyhat-server-2.onrender.com/api/products/${id}`);
        setFormData({
          name: data.name,
          description: data.description,
          category: data.category,
          price: data.price,
          stock: data.stock,
          discount: data.discount || 0
        });
        setExistingImages(data.images || []);
      } catch (error) {
        console.error(error);
        alert('Failed to load product details');
        navigate('/admin/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    
    // Create previews
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      
      // Only append new images if they were selected
      if (newImages.length > 0) {
        newImages.forEach(image => data.append('images', image));
      }

      const config = { 
        headers: { 
          Authorization: `Bearer ${currentUser.firebaseUid}` 
        } 
      };
      
      await axios.put(`https://buyhat-server-2.onrender.com/api/products/${id}`, data, config);
      alert('Product updated successfully!');
      navigate('/admin/products');
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating product');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin/products" className="w-10 h-10 rounded-full border border-ash flex items-center justify-center hover:bg-blackAccent hover:text-white transition-all">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tighter uppercase">Edit Product</h1>
            <p className="text-darkAsh text-xs uppercase tracking-widest font-semibold mt-1">Refining Item Attributes</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-darkAsh">
           <History className="w-4 h-4" /> Last Updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-ash rounded-[2.5rem] p-8 md:p-12 shadow-soft relative overflow-hidden"
      >
        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-darkAsh border-b border-ash pb-4 mb-6 text-left">General Information</h3>
               
               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Product Name</label>
                  <input 
                    required 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold"
                  />
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Category Mapping</label>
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
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Detailed Description</label>
                  <textarea 
                    required 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm font-semibold resize-none text-left"
                  ></textarea>
               </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-darkAsh border-b border-ash pb-4 mb-6 text-left">Inventory Data</h3>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Price ($)</label>
                    <div className="relative">
                      <input 
                        required 
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                      />
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Discount %</label>
                    <div className="relative">
                      <input 
                        type="number"
                        name="discount"
                        value={formData.discount}
                        onChange={handleChange}
                        className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                      />
                      <Percent className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                    </div>
                  </div>
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Available Units</label>
                  <div className="relative">
                    <input 
                      required 
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      className="w-full bg-ash/30 border border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-4 px-6 pl-10 outline-none transition-all text-sm font-semibold"
                    />
                    <Box className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-darkAsh" />
                  </div>
               </div>

               <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 ml-1 text-left">Update Images (Replace All)</label>
                  <label className="flex flex-col items-center justify-center w-full h-32 bg-ash/20 border-2 border-dashed border-ash rounded-2xl cursor-pointer hover:bg-ash/30 transition-all group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-8 h-8 text-darkAsh group-hover:text-blackAccent transition-colors" />
                      <p className="pt-2 text-[10px] font-black uppercase tracking-tighter text-darkAsh text-center px-4">Upload new set of images</p>
                    </div>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleImageChange} />
                  </label>
                  
                  {previews.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-blackAccent mb-2 text-left">New Selection:</p>
                      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {previews.map((src, i) => (
                          <div key={i} className="min-w-20 w-20 h-20 bg-ash rounded-xl overflow-hidden border border-ash">
                             <img src={src} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    existingImages.length > 0 && (
                      <div className="mt-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-darkAsh mb-2 text-left">Current Images:</p>
                        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                          {existingImages.map((src, i) => (
                            <div key={i} className="min-w-20 w-20 h-20 bg-ash/50 rounded-xl overflow-hidden border border-ash/50 opacity-60">
                               <img src={src} alt="Current" className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )}
               </div>
            </div>
          </div>

          <div className="pt-8 border-t border-ash flex justify-end gap-4">
            <Link to="/admin/products" className="px-8 py-4 rounded-full border border-ash font-bold text-xs uppercase tracking-widest hover:bg-ash transition-all">
              Discard Changes
            </Link>
            <button 
              type="submit" 
              disabled={updating}
              className="btn-primary flex-1 md:flex-none px-12 py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              {updating ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><Check className="w-5 h-5" /> Sync Modifications</>}
            </button>
          </div>
        </form>
        {/* Background decorative blob */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-ash/10 rounded-full blur-3xl -z-10 -translate-y-32 translate-x-32"></div>
      </motion.div>
    </div>
  );
};

export default EditProduct;
