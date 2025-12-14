import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import Button from './Button';
import { Candy, User, LogOut } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <div
          className="flex items-center cursor-pointer"
          onClick={() => onNavigate('dashboard')}
        >
          <Candy className="w-7 h-7 text-candy-600 mr-2" />
          <span className="text-xl font-bold text-candy-600">
            Hari Ram Sweets
          </span>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <User className="w-5 h-5 text-candy-600" />
              <span>{user.username}</span>
              {user.role === UserRole.ADMIN && (
                <span className="text-xs bg-purple-100 px-2 py-1 rounded">
                  ADMIN
                </span>
              )}
            </div>
            <Button size="sm" variant="ghost" onClick={logout}>
              <LogOut className="w-4 h-4 mr-1" />
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onNavigate('login')}>
              Login
            </Button>
            <Button onClick={() => onNavigate('register')}>
              Register
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
