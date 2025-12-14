import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockDB } from '../services/mockDb';
import { Sweet, UserRole } from '../types';
import SweetCard from '../components/SweetCard';
import SweetForm from '../components/SweetForm';
import Button from '../components/Button';
import { CATEGORIES } from '../constants';
import { Plus, Search, Filter, X } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const [items, setItems] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);

  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('All');

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Sweet | undefined>();

  useEffect(() => {
    const loadSweets = async () => {
      const data = await mockDB.getSweets();
      setItems(data);
      setLoading(false);
    };
    loadSweets();
  }, []);

  const visibleSweets = useMemo(() => {
    return items.filter(item => {
      const textMatch =
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(searchText.toLowerCase());

      const categoryMatch =
        category === 'All' || item.category === category;

      return textMatch && categoryMatch;
    });
  }, [items, searchText, category]);

  const buySweet = async (id: string) => {
    setActiveId(id);
    const updated = await mockDB.purchaseSweet(id);
    setItems(prev => prev.map(s => (s.id === id ? updated : s)));
    setActiveId(null);
  };

  const restockSweet = async (id: string) => {
    setActiveId(id);
    const updated = await mockDB.restockSweet(id, 10);
    setItems(prev => prev.map(s => (s.id === id ? updated : s)));
    setActiveId(null);
  };

  const removeSweet = async (id: string) => {
    if (!window.confirm('Delete this sweet?')) return;
    setActiveId(id);
    await mockDB.deleteSweet(id);
    setItems(prev => prev.filter(s => s.id !== id));
    setActiveId(null);
  };

  const submitForm = async (data: Omit<Sweet, 'id'>) => {
    setLoading(true);
    if (editItem) {
      const updated = await mockDB.updateSweet(editItem.id, data);
      setItems(prev => prev.map(s => (s.id === updated.id ? updated : s)));
    } else {
      const created = await mockDB.addSweet(data);
      setItems(prev => [...prev, created]);
    }
    setShowForm(false);
    setEditItem(undefined);
    setLoading(false);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Sweet Inventory</h1>
            <p className="text-sm text-gray-500">
              Manage sweets for Hari Ram Sweets
            </p>
          </div>

          {user?.role === UserRole.ADMIN && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Sweet
            </Button>
          )}
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              placeholder="Search sweets..."
              className="w-full pl-9 py-2 border rounded-lg"
            />
          </div>

          <div className="relative w-60">
            <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full pl-9 py-2 border rounded-lg"
            >
              {CATEGORIES.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="h-10 w-10 animate-spin border-b-2 border-candy-600 rounded-full"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSweets.map(item => (
            <SweetCard
              key={item.id}
              sweet={item}
              isProcessing={activeId === item.id}
              onPurchase={buySweet}
              onRestock={restockSweet}
              onEdit={s => {
                setEditItem(s);
                setShowForm(true);
              }}
              onDelete={removeSweet}
            />
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between mb-4">
              <h3 className="font-semibold">
                {editItem ? 'Edit Sweet' : 'Add Sweet'}
              </h3>
              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <SweetForm
              initialData={editItem}
              onSubmit={submitForm}
              onCancel={() => setShowForm(false)}
              isLoading={loading}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
