import React from 'react';
import { Product } from '../types';
import { TrashIcon, PencilIcon, HeartIcon, ChatBubbleLeftIcon } from './icons/Icons';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  isInWishlist?: boolean;
  onToggleWishlist?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onDelete, onEdit, isInWishlist, onToggleWishlist }) => {
  
  const handleActionClick = (e: React.MouseEvent, action?: () => void) => {
    e.stopPropagation(); // Prevent the card's onClick from firing
    action?.();
  };

  return (
    <div 
      className="bg-surface rounded-lg shadow-md overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-all duration-300 group flex flex-col"
      onClick={onClick}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={product.imageUrl} alt={product.name} />
        <div className="absolute top-2 right-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.category}
        </div>
         {onToggleWishlist && (
          <button
            onClick={(e) => handleActionClick(e, onToggleWishlist)}
            className={`absolute top-2 left-2 p-1.5 rounded-full transition-colors duration-200 ${isInWishlist ? 'text-red-500 bg-red-100' : 'text-gray-400 bg-white/70 hover:text-red-500'}`}
            aria-label={isInWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <HeartIcon className="h-5 w-5" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" />
          </button>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-on-surface truncate group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="text-2xl font-bold text-primary mt-2">GH₵{product.price.toFixed(2)}</p>
        <div className="flex-grow" />
        <div className="flex items-center mt-3 pt-3 border-t border-gray-200">
            <img className="w-8 h-8 rounded-full object-cover" src={product.seller.avatarUrl} alt={product.seller.name} />
            <p className="text-sm text-on-surface-secondary ml-2">{product.seller.name}</p>
            {product.comments && product.comments.length > 0 && (
              <div className="flex items-center text-xs text-on-surface-secondary ml-4">
                  <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                  <span>{product.comments.length}</span>
              </div>
            )}
            <div className="ml-auto flex items-center gap-1">
              {onEdit && (
                  <button
                      onClick={(e) => handleActionClick(e, onEdit)}
                      className="p-1.5 rounded-full text-gray-400 hover:bg-blue-100 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      aria-label={`Edit ${product.name}`}
                  >
                      <PencilIcon className="h-5 w-5" />
                  </button>
              )}
              {onDelete && (
                  <button
                      onClick={(e) => handleActionClick(e, onDelete)}
                      className="p-1.5 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                      aria-label={`Delete ${product.name}`}
                  >
                      <TrashIcon className="h-5 w-5" />
                  </button>
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;