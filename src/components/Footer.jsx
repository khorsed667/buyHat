import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blackAccent text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tighter uppercase font-sans">BuyHut</h3>
            <p className="text-darkAsh text-sm">
              Premium quality products for a modern lifestyle. Designed with simplicity in mind.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-2 text-sm text-darkAsh">
              <li><Link to="/" className="hover:text-white transition-colors">Men</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Women</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase">Support</h4>
            <ul className="space-y-2 text-sm text-darkAsh">
              <li><Link to="/" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase">Contact</h4>
            <ul className="space-y-2 text-sm text-darkAsh">
              <li>support@buyhut.com</li>
              <li>+1 (800) 123-4567</li>
              <li>123 E-commerce St, NY 10001</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-darkAsh">
          <p>&copy; {new Date().getFullYear()} BuyHut. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
