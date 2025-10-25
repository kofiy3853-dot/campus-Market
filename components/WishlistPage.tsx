import React from 'react';
import { Product } from '../types';
import ProductGrid from './ProductGrid';
import { HeartIcon } from './icons/Icons';

interface WishlistPageProps {
  products: Product[];
  wishlist: number[];
  onProductClick: (product: Product) => void;
  onToggleWishlist: (productId: number) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ products, wishlist, onProductClick, onToggleWishlist }) => {
  const wishlistedProducts = products.filter(product => wishlist.includes(product.id));

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-on-surface mb-6">Your Wishlist</h1>
      {wishlistedProducts.length > 0 ? (
        <ProductGrid 
          products={wishlistedProducts}
          onProductClick={onProductClick}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
        />
      ) : (
        <div className="text-center py-16 px-4 bg-surface rounded-lg shadow-md">
          <HeartIcon className="mx-auto h-12 w-12 text-gray-300" strokeWidth={1} />
          <h3 className="mt-4 text-xl font-semibold text-on-surface">Your wishlist is empty.</h3>
          <p className="text-on-surface-secondary mt-2">
            Click the heart on any item to save it here for later!
          </p>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;