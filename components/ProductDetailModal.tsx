
import React from 'react';
import { Product } from '../types';
import { XIcon, HeartIcon, ChatBubbleLeftIcon } from './icons/Icons';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  isInWishlist: boolean;
  onToggleWishlist: (productId: number) => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, isInWishlist, onToggleWishlist }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-surface rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:w-1/2 relative">
          <img src={product.imageUrl} alt={product.name} className="w-full h-64 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none" />
          <div className="absolute top-4 left-4 bg-secondary text-white text-sm font-bold px-3 py-1 rounded-full">
            {product.category}
          </div>
        </div>
        <div className="md:w-1/2 p-6 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold text-on-surface">{product.name}</h2>
            <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600">
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          <p className="text-3xl font-bold text-primary my-4">GH₵{product.price.toFixed(2)}</p>
          <div className="flex items-center mb-4">
            <img className="w-10 h-10 rounded-full object-cover" src={product.seller.avatarUrl} alt={product.seller.name} />
            <p className="text-md text-on-surface-secondary ml-3 font-semibold">{product.seller.name}</p>
          </div>
          
          <div className="prose max-w-none text-on-surface-secondary mb-6">
            <p>{product.description}</p>
          </div>

          <div className="mt-auto pt-6 flex gap-4">
            <button className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-focus transition-colors">
              Contact Seller
            </button>
            <button 
              onClick={() => onToggleWishlist(product.id)}
              className={`p-3 rounded-lg border-2 transition-colors ${isInWishlist ? 'border-red-500 bg-red-100 text-red-500' : 'border-gray-300 text-gray-500 hover:border-red-500 hover:text-red-500'}`}
              aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <HeartIcon className="h-6 w-6" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" />
            </button>
          </div>
          
          {product.comments && product.comments.length > 0 && (
            <div className="mt-6 border-t pt-4">
              <h3 className="font-semibold text-lg mb-2 flex items-center"><ChatBubbleLeftIcon className="h-5 w-5 mr-2" /> Comments</h3>
              <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
                {product.comments.map((comment, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                        <p className="font-bold text-sm">{comment.author}</p>
                        <p className="text-sm text-on-surface-secondary">{comment.text}</p>
                        <p className="text-xs text-gray-400 text-right">{comment.date}</p>
                    </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
       <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ProductDetailModal;
