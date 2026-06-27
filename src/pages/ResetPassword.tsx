import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext.tsx';
import { AuthService } from '../services/api.js';

export const ResetPassword: React.FC = () => {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setCurrentTab } = useCart();

  useEffect(() => {
    // For demo purposes, auto-fill the token if it was generated in the local storage
    const demoToken = localStorage.getItem('siri_demo_reset_token');
    if (demoToken) {
      setToken(demoToken);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    
    try {
      const response = await AuthService.resetPassword({ token, newPassword });
      if (response.success) {
        setMessage('Password has been successfully updated.');
        localStorage.removeItem('siri_demo_reset_token');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-offwhite">
      <div className="max-w-md w-full space-y-8 p-10 bg-white shadow-xl rounded-xl border border-gold-200/40">
        <div>
          <h2 className="mt-2 text-center text-3xl font-display tracking-widest text-charcoal uppercase">
            Reset Password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500 font-light">
            Enter your reset token and your new password
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-500 text-sm text-center bg-red-50 py-2 rounded">{error}</div>}
          {message && <div className="text-green-600 text-sm text-center bg-green-50 py-2 rounded">{message}</div>}
          
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="sr-only">Reset Token</label>
              <input
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded focus:outline-none focus:ring-gold-500 focus:border-gold-500 focus:z-10 sm:text-sm"
                placeholder="Reset Token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
            </div>
            <div>
              <label className="sr-only">New Password</label>
              <input
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded focus:outline-none focus:ring-gold-500 focus:border-gold-500 focus:z-10 sm:text-sm"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading || !!message}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded text-white ${message ? 'bg-green-600' : 'bg-charcoal hover:bg-black'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 transition-colors`}
            >
              {loading ? 'Updating...' : message ? 'Updated' : 'Update Password'}
            </button>
          </div>
        </form>

        {message && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setCurrentTab('login')}
              className="text-sm text-charcoal font-semibold border border-charcoal rounded px-4 py-2 hover:bg-gray-50 transition"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
