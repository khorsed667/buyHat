import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/products?limit=15&page=${page}`);
      setProducts(data.products);
      setTotalPages(data.pages);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
        await axios.delete(`http://localhost:5000/api/products/${id}`, config);
        fetchProducts();
      } catch (error) {
        alert("Failed to delete. Wait, do you own this product?");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tighter uppercase">Manage Products</h1>
        <button className="btn-primary">Add Product</button>
      </div>

      <div className="bg-white border border-ash rounded-2xl shadow-soft overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-ash text-xs tracking-widest uppercase text-darkAsh">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Category</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className="border-b border-ash last:border-0 hover:bg-gray-50">
                <td className="p-4 font-semibold">{product.name}</td>
                <td className="p-4">${product.price.toFixed(2)}</td>
                <td className="p-4">{product.category}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${product.stock < 10 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button className="text-blue-500 hover:text-blue-700 font-semibold text-sm">Edit</button>
                  <button onClick={() => deleteProduct(product._id)} className="text-red-500 hover:text-red-700 font-semibold text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center mt-8 gap-2">
        <button 
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="border border-ash px-4 py-2 bg-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2 font-semibold">{page} / {totalPages}</span>
        <button 
          disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
          className="border border-ash px-4 py-2 bg-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminProducts;
