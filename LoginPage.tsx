import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDB } from '../services/mockDb';
import Input from '../components/Input';
import Button from '../components/Button';
import { Candy } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { user, token } = await mockDB.login(email, password);
      login(user, token);
      onNavigate('dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md">
        <div className="text-center mb-6">
          <div className="inline-flex p-3 bg-candy-100 rounded-full mb-3">
            <Candy className="h-7 w-7 text-candy-600" />
          </div>
          <h2 className="text-2xl font-semibold">Hari Ram Sweets</h2>
          <p className="text-sm text-gray-500">
            Login to continue
          </p>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={submitLogin} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="w-full" isLoading={loading}>
            Login
          </Button>

          <p className="text-center text-sm text-gray-500">
            New user?{' '}
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="text-candy-600 font-medium"
            >
              Register here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
