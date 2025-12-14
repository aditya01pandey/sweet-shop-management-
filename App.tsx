import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';


const MainContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [page, setPage] = useState<string>('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-candy-50">
        <div className="h-12 w-12 rounded-full border-b-2 border-candy-600 animate-spin"></div>
      </div>
    );
  }

  const loadPage = () => {
    if (page === 'login') {
      return <LoginPage onNavigate={setPage} />;
    }

    if (page === 'register') {
      return <RegisterPage onNavigate={setPage} />;
    }

    if (!user) {
      return <LoginPage onNavigate={setPage} />;
    }

    return <Dashboard />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-candy-50 text-gray-900 font-sans">
      <Navbar onNavigate={setPage} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {loadPage()}
      </main>

      <footer className="bg-white border-t border-candy-100 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Hari Ram Sweets. All rights reserved.
          </p>
          <p className="mt-1 text-xs">
            Sweet Shop Management System
          </p>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
};

export default App;
