import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onDelete?: (productId: number) => void;
  onEdit?: (product: Product) => void;
  wishlist?: number[];
  onToggleWishlist?: (productId: number) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductClick, onDelete, onEdit, wishlist = [], onToggleWishlist }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onClick={() => onProductClick(product)}
          onDelete={onDelete ? () => onDelete(product.id) : undefined}
          onEdit={onEdit ? () => onEdit(product) : undefined}
          isInWishlist={wishlist.includes(product.id)}
          onToggleWishlist={onToggleWishlist ? () => onToggleWishlist(product.id) : undefined}
        />
      ))}
    </div>
  );
};

export default ProductGrid;