import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const sizes = ['S', 'M', 'L', 'XL'];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        
        // Recently Viewed items logic
        let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        if (!recentlyViewed.some(p => p._id === data._id)) {
          recentlyViewed.push(data);
          if (recentlyViewed.length > 5) recentlyViewed.shift();
          localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-[80vh] flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="h-[80vh] flex items-center justify-center">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="text-sm text-darkAsh mb-8 uppercase tracking-widest">
        Home &gt; {product.category} &gt; {product.name}
      </div>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
        {/* Gallery */}
        <div className="mb-10 lg:mb-0">
          <div className="bg-ash rounded-2xl overflow-hidden aspect-[4/5] relative">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="object-cover w-full h-full"
            />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">
                Sale {product.discount}%
              </span>
            )}
          </div>
        </div>

        {/* Product Info - Sticky */}
        <div className="lg:sticky lg:top-24 h-max">
          <h1 className="text-4xl font-bold tracking-tighter uppercase mb-4">{product.name}</h1>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-semibold">${product.price}</span>
            {product.discount > 0 && (
              <span className="text-lg text-darkAsh line-through">
                ${(product.price / (1 - product.discount/100)).toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-8">{product.description}</p>

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold tracking-widest uppercase">Size</span>
              <button className="text-sm text-darkAsh hover:text-blackAccent underline">Size Guide</button>
            </div>
            <div className="flex gap-4">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 flex items-center justify-center border transition-all ${
                    selectedSize === size
                      ? 'bg-blackAccent text-white border-blackAccent'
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
              className="flex-1 btn-primary uppercase tracking-widest"
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button className="w-14 h-14 border border-ash flex items-center justify-center hover:border-blackAccent transition-all rounded">
              ♥
            </button>
          </div>

          {product.stock > 0 && product.stock < 10 && (
            <p className="mt-4 text-red-500 font-semibold text-sm">
              Only {product.stock} items left in stock!
            </p>
          )}

          {/* Accordions simulating description, shipping */}
          <div className="mt-12 space-y-4 border-t border-ash pt-8">
            <details className="cursor-pointer group">
              <summary className="font-semibold uppercase tracking-widest flex justify-between items-center">
                Shipping & Returns
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                Free shipping on all orders over $50. Returns accepted within 30 days of purchase.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
