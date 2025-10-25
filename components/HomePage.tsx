import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import CategoryFilter from './CategoryFilter';
import ProductGrid from './ProductGrid';

interface HomePageProps {
  products: Product[];
  searchTerm: string;
  onProductClick: (product: Product) => void;
  wishlist: number[];
  onToggleWishlist: (productId: number) => void;
}

const HomePage: React.FC<HomePageProps> = ({ products, searchTerm, onProductClick, wishlist, onToggleWishlist }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className="md:w-1/4 lg:w-1/5">
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </aside>
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-6 text-on-surface">For Sale</h2>
        {filteredProducts.length > 0 ? (
             <ProductGrid 
                products={filteredProducts} 
                onProductClick={onProductClick}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
             />
        ) : (
            <div className="text-center py-16 px-4 bg-surface rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-on-surface">No items found</h3>
                <p className="text-on-surface-secondary mt-2">Try adjusting your search or filter settings.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;