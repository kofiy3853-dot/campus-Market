
import React, { useState, createContext } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ProfilePage from './components/ProfilePage';
import OrderHistoryPage from './components/OrderHistoryPage';
import WishlistPage from './components/WishlistPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ProtectedRoute from './components/ProtectedRoute';
import ProductDetailModal from './components/ProductDetailModal';
import SellItemModal from './components/SellItemModal';
import { Product, User } from './types';
import { INITIAL_PRODUCTS } from './constants';

// Create a simple Auth context
interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}
export const AuthContext = createContext<AuthContextType | null>(null);

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSellModalOpen, setSellModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null); // Simplified auth state
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    const from = location.state?.from?.pathname || "/";
    navigate(from, { replace: true });
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetailModal = () => {
    setSelectedProduct(null);
  };
  
  const handleOpenSellModal = (productToEdit?: Product) => {
    if (productToEdit) {
      setEditingProduct(productToEdit);
    } else {
      setEditingProduct(null);
    }
    setSellModalOpen(true);
  };

  const handleCloseSellModal = () => {
    setSellModalOpen(false);
    setEditingProduct(null);
  };
  
  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      // Mock user for new product
      const newProduct = { ...product, id: Date.now(), seller: { name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=alice' } };
      setProducts([newProduct, ...products]);
    }
    handleCloseSellModal();
  };

  const handleDeleteProduct = (productId: number) => {
    setProducts(products.filter(p => p.id !== productId));
  };
  
  const handleToggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const authContextValue = { user, login: handleLogin, logout: handleLogout };
  const userProducts = products.filter(p => p.seller.name === user?.name);


  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="flex flex-col min-h-screen bg-background text-on-background">
        <Header 
          onSearch={setSearchTerm} 
          onSellClick={() => handleOpenSellModal()} 
        />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route path="/" element={
              <ProtectedRoute>
                <HomePage 
                  products={products} 
                  searchTerm={searchTerm} 
                  onProductClick={handleProductClick}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage 
                  products={userProducts}
                  onEditProduct={handleOpenSellModal}
                  onDeleteProduct={handleDeleteProduct}
                  onProductClick={handleProductClick}
                />
              </ProtectedRoute>
            } />
            <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
            <Route path="/wishlist" element={
              <ProtectedRoute>
                <WishlistPage 
                  products={products}
                  wishlist={wishlist}
                  onProductClick={handleProductClick}
                  onToggleWishlist={handleToggleWishlist}
                />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <Footer />

        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={handleCloseDetailModal}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={wishlist.includes(selectedProduct.id)}
          />
        )}
        {isSellModalOpen && (
          <SellItemModal
            isOpen={isSellModalOpen}
            onClose={handleCloseSellModal}
            onSave={handleSaveProduct}
            productToEdit={editingProduct}
          />
        )}
      </div>
    </AuthContext.Provider>
  );
};

export default App;
