import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext.tsx';
import { AuthService } from '../services/api.js';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setCurrentTab } = useCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    
    try {
      const response = await AuthService.forgotPassword({ email });
      if (response.success) {
        setMessage('Password reset instructions have been sent (check console for demo token).');
        // In a real app we'd redirect to home or login after a delay, or show a checkmark.
        // For the demo, we log the token which was returned for convenience.
        if (response.resetToken) {
          console.log("Demo Reset Token:", response.resetToken);
          localStorage.setItem('siri_demo_reset_token', response.resetToken);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to request reset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-offwhite">
      <div className="max-w-md w-full space-y-8 p-10 bg-white shadow-xl rounded-xl border border-gold-200/40">
        <div>
          <h2 className="mt-2 text-center text-3xl font-display tracking-widest text-charcoal uppercase">
            Recover Account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500 font-light">
            Enter your email to receive a password reset link
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-500 text-sm text-center bg-red-50 py-2 rounded">{error}</div>}
          {message && <div className="text-green-600 text-sm text-center bg-green-50 py-2 rounded">{message}</div>}
          
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="sr-only">Email address</label>
              <input
                type="email"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded focus:outline-none focus:ring-gold-500 focus:border-gold-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded text-white bg-charcoal hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 transition-colors"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </div>
        </form>
        
        {message && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setCurrentTab('reset-password')}
              className="text-sm text-gold-600 font-semibold border border-gold-600 rounded px-4 py-2 hover:bg-gold-50 transition"
            >
              Proceed to Reset (Demo Flow)
            </button>
          </div>
        )}

        <div className="text-center mt-4">
          <button onClick={() => setCurrentTab('login')} className="text-sm text-gray-500 hover:text-charcoal transition-colors">
            Back to <span className="font-semibold text-gold-600">Login</span>
          </button>
        </div>
      </div>
    </div>
  );
};
