import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await loginWithEmail(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Please check your credentials.');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Failed to sign in with Google.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-ash px-4 py-12">
      <div className="max-w-md w-full glass rounded-2xl shadow-soft p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Welcome Back</h2>
          <p className="text-darkAsh">Sign in to your BuyHut account</p>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="email"
              required
              placeholder="Email address"
              className="w-full bg-white border border-ash focus:border-blackAccent rounded-lg py-3 px-4 outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <input
              type="password"
              required
              placeholder="Password"
              className="w-full bg-white border border-ash focus:border-blackAccent rounded-lg py-3 px-4 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full btn-primary uppercase tracking-widest text-sm">
            Sign In
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-ash"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-darkAsh backdrop-blur-md">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            className="mt-6 w-full flex items-center justify-center gap-3 bg-white border border-ash text-blackAccent font-medium py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
            Google
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-darkAsh">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-blackAccent hover:underline">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
