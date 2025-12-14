import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDB } from '../services/mockDb';
import { UserRole } from '../types';
import Input from '../components/Input';
import Button from '../components/Button';
import { Candy } from 'lucide-react';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  const { login } = useAuth();

  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    role: UserRole.CUSTOMER,
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      await mockDB.register(
        userData.username,
        userData.email,
        userData.password,
        userData.role
      );

      // auto login after registration
      const { user, token } = await mockDB.login(
        userData.email,
        userData.password
      );

      login(user, token);
      onNavigate('dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <div className="text-center mb-7">
          <div className="inline-flex p-3 bg-candy-100 rounded-full mb-3">
            <Candy className="h-7 w-7 text-candy-600" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Create Account
          </h2>
          <p className="text-sm text-gray-500">
            Register for Hari Ram Sweets
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-md">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Username"
            name="username"
            value={userData.username}
            onChange={handleInputChange}
            placeholder="Your name"
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={userData.email}
            onChange={handleInputChange}
            placeholder="user@hariramsweets.com"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={userData.password}
            onChange={handleInputChange}
            placeholder="Create password"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role (demo only)
            </label>
            <select
              name="role"
              value={userData.role}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-candy-500"
            >
              <option value={UserRole.CUSTOMER}>Customer</option>
              <option value={UserRole.ADMIN}>Admin</option>
            </select>
          </div>

          <Button type="submit" className="w-full" isLoading={loading}>
            Register
          </Button>

          <p className="text-center text-sm text-gray-500">
            Already registered?{' '}
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-candy-600 font-medium"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
