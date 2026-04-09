import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { registerWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      // In a real app we'd update profile with the name, but sync deals with it
      await registerWithEmail(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to create an account. ' + err.message);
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
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Create Account</h2>
          <p className="text-darkAsh">Join BuyHut for a premium experience</p>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full bg-white border border-ash focus:border-blackAccent rounded-lg py-3 px-4 outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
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
            Register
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
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-blackAccent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
