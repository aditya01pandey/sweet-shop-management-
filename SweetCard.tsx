import React from 'react';
import { Sweet, UserRole } from '../types';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import { Edit2, Trash2, ShoppingBag, Plus } from 'lucide-react';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase: (id: string) => void;
  onRestock: (id: string) => void;
  onEdit: (sweet: Sweet) => void;
  onDelete: (id: string) => void;
  isProcessing: boolean;
}

const SweetCard: React.FC<SweetCardProps> = ({
  sweet,
  onPurchase,
  onRestock,
  onEdit,
  onDelete,
  isProcessing,
}) => {
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.ADMIN;
  const outOfStock = sweet.quantity === 0;

  return (
    <div className="bg-white rounded-xl border border-candy-100 shadow-sm hover:shadow-md transition flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-candy-50">
        <img
          src={sweet.imageUrl}
          alt={sweet.name}
          className="h-full w-full object-cover"
        />

        {outOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold px-4 py-1 border rounded-full">
              Sold Out
            </span>
          </div>
        )}

        <span className="absolute top-2 right-2 bg-white text-candy-600 text-xs font-semibold px-2 py-1 rounded-full">
          {sweet.category}
        </span>
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between mb-1">
          <h3 className="font-semibold text-lg truncate">{sweet.name}</h3>
          <span className="font-bold text-candy-600">
            ${sweet.price.toFixed(2)}
          </span>
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {sweet.description}
        </p>

        <div className="text-sm text-gray-500 mb-4">
          Stock:{' '}
          <span
            className={`font-semibold ${
              outOfStock ? 'text-red-500' : 'text-green-600'
            }`}
          >
            {sweet.quantity}
          </span>
        </div>

        {/* Actions */}
        <Button
          className="w-full"
          disabled={outOfStock || isProcessing}
          onClick={() => onPurchase(sweet.id)}
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Buy
        </Button>

        {isAdmin && (
          <div className="flex gap-2 mt-3 border-t pt-3">
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              disabled={isProcessing}
              onClick={() => onRestock(sweet.id)}
            >
              <Plus className="w-3 h-3 mr-1" />
              Restock
            </Button>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => onEdit(sweet)}
            >
              <Edit2 className="w-4 h-4" />
            </Button>

            <Button
              size="sm"
              variant="ghost"
              className="text-red-600"
              onClick={() => onDelete(sweet.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SweetCard;
