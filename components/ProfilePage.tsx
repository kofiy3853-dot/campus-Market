
import React, { useState, useContext } from 'react';
import { Product } from '../types';
import ProductGrid from './ProductGrid';
import ConfirmationModal from './ConfirmationModal';
import { AuthContext } from '../App';

interface ProfilePageProps {
  products: Product[];
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  onProductClick: (product: Product) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ products, onEditProduct, onDeleteProduct, onProductClick }) => {
  const [productToDelete, setProductToDelete] = useState<number | null>(null);
  const auth = useContext(AuthContext);

  const handleDeleteRequest = (productId: number) => {
    setProductToDelete(productId);
  };
  
  const confirmDelete = () => {
    if (productToDelete) {
      onDeleteProduct(productToDelete);
      setProductToDelete(null);
    }
  };

  const cancelDelete = () => {
    setProductToDelete(null);
  };
  
  const user = auth?.user || {
    name: 'Guest',
    email: '',
    avatarUrl: '',
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-surface p-6 rounded-lg shadow-md mb-8 flex items-center gap-6">
        <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full object-cover" />
        <div>
            <h1 className="text-3xl font-bold text-on-surface">{user.name}</h1>
            <p className="text-on-surface-secondary">{user.email}</p>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-6 text-on-surface">Your Listings</h2>

      {products.length > 0 ? (
        <ProductGrid 
          products={products}
          onProductClick={onProductClick}
          onDelete={handleDeleteRequest}
          onEdit={onEditProduct}
        />
      ) : (
        <div className="text-center py-16 px-4 bg-surface rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-on-surface">You haven't listed any items yet.</h3>
            <p className="text-on-surface-secondary mt-2">Click the "Sell" button to get started!</p>
        </div>
      )}

      <ConfirmationModal
        isOpen={!!productToDelete}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Delete Item"
        message="Are you sure you want to permanently delete this listing? This action cannot be undone."
      />
    </div>
  );
};

export default ProfilePage;
