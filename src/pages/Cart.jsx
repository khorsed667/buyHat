import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [{
      _id: 'mock1',
      name: 'Premium Leather Jacket',
      price: 150.00,
      qty: 1,
      image: 'https://source.unsplash.com/random/400x400/?jacket'
    }];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    window.dispatchEvent(new Event('cartUpdated'));
  }, [cartItems]);

  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [deliveryAddress, setDeliveryAddress] = useState({
    address: '', city: '', postalCode: '', country: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('SSLCOMMERZ');
  
  const queryParams = new URLSearchParams(location.search);
  const paymentStatus = queryParams.get('status');

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice === 0 ? 0 : 1.00; // Flat 1$ shipping
  const totalPrice = itemsPrice + shippingPrice;

  const updateQty = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item._id === id) {
        const newQty = item.qty + delta;
        return { ...item, qty: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert("Please login first");
      return navigate('/login');
    }

    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      const { data } = await axios.post('https://buyhat-server-2.onrender.com/api/orders', {
        orderItems: cartItems.map(x => ({
          name: x.name,
          qty: x.qty,
          image: x.image,
          price: x.price,
          product: '123456789012222222222222' // mock relation
        })),
        deliveryAddress,
        paymentMethod,
        itemsPrice, shippingPrice, totalPrice
      }, config);

      if (paymentMethod === 'SSLCOMMERZ') {
        window.location.replace(data.url);
      } else {
        alert("Order completed via COD!");
        setCartItems([]);
      }
    } catch (error) {
      console.error(error);
      alert('Error placing order');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tighter uppercase mb-8">Shopping Cart</h1>
      
      {paymentStatus === 'failed' && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">Payment Failed! Please try again.</div>
      )}
      {paymentStatus === 'canceled' && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">Payment Canceled.</div>
      )}

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          {/* Free shipping progress bar */}
          <div className="bg-ash rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold mb-2">
              {itemsPrice < 50 ? `You are $${(50 - itemsPrice).toFixed(2)} away from Free Shipping!` : 'You unlocked Free Shipping!'}
            </p>
            <div className="w-full bg-white h-2 rounded-full overflow-hidden">
              <div 
                className="bg-blackAccent h-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (itemsPrice / 50) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex gap-4 p-4 border border-ash rounded-lg shadow-sm">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <h3 className="font-semibold uppercase tracking-wide text-sm">{item.name}</h3>
                    <button onClick={() => removeItem(item._id)} className="text-red-500 text-sm font-medium hover:underline">Remove</button>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-ash rounded-full overflow-hidden">
                      <button onClick={() => updateQty(item._id, -1)} className="px-3 py-1 hover:bg-ash">-</button>
                      <span className="px-3 py-1 font-semibold text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item._id, 1)} className="px-3 py-1 hover:bg-ash">+</button>
                    </div>
                    <span className="font-semibold">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Form */}
        <div className="lg:col-span-5 mt-10 lg:mt-0">
          <div className="bg-gray-50 border border-ash rounded-2xl p-6 shadow-soft">
            <h2 className="text-xl font-bold tracking-tighter uppercase mb-6">Order Summary</h2>
            <div className="space-y-4 text-sm mb-6 border-b border-ash pb-6">
              <div className="flex justify-between"><span>Subtotal</span><span>${itemsPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>${shippingPrice.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-lg pt-4 border-t border-ash">
                <span>Total</span><span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-6">
              <h3 className="font-semibold uppercase tracking-widest text-sm">Delivery Address</h3>
              <input required type="text" placeholder="Address" className="w-full bg-white border border-ash focus:border-blackAccent rounded py-2 px-3 outline-none text-sm" value={deliveryAddress.address} onChange={(e) => setDeliveryAddress({...deliveryAddress, address: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="City" className="w-full bg-white border border-ash focus:border-blackAccent rounded py-2 px-3 outline-none text-sm" value={deliveryAddress.city} onChange={(e) => setDeliveryAddress({...deliveryAddress, city: e.target.value})} />
                <input required type="text" placeholder="Postal Code" className="w-full bg-white border border-ash focus:border-blackAccent rounded py-2 px-3 outline-none text-sm" value={deliveryAddress.postalCode} onChange={(e) => setDeliveryAddress({...deliveryAddress, postalCode: e.target.value})} />
              </div>
              <input required type="text" placeholder="Country" className="w-full bg-white border border-ash focus:border-blackAccent rounded py-2 px-3 outline-none text-sm" value={deliveryAddress.country} onChange={(e) => setDeliveryAddress({...deliveryAddress, country: e.target.value})} />

              <h3 className="font-semibold uppercase tracking-widest text-sm mt-6">Payment Method</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer border p-3 rounded hover:border-blackAccent">
                  <input type="radio" name="payment" value="SSLCOMMERZ" checked={paymentMethod === 'SSLCOMMERZ'} onChange={(e) => setPaymentMethod(e.target.value)} />
                  Pay Online (SSLCommerz)
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer border p-3 rounded hover:border-blackAccent">
                  <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={(e) => setPaymentMethod(e.target.value)} />
                  Cash on Delivery (Pending)
                </label>
              </div>

              <button type="submit" className="w-full btn-primary mt-6 tracking-widest text-sm uppercase">
                Proceed to Checkout
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
