
import React, { useState, useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { SearchIcon, PlusCircleIcon, ShoppingBagIcon } from './icons/Icons';
import { AuthContext } from '../App';

interface HeaderProps {
  onSearch: (term: string) => void;
  onSellClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onSellClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const auth = useContext(AuthContext);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <header className="bg-surface shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
              <ShoppingBagIcon className="h-7 w-7" />
              <span>CampusMarket</span>
            </Link>
          </div>

          <div className="hidden md:flex flex-grow max-w-xl mx-8">
            <form onSubmit={handleSearchSubmit} className="w-full flex">
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-focus"
                placeholder="Search for textbooks, electronics, and more..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="bg-primary text-white px-4 rounded-r-md hover:bg-primary-focus transition-colors">
                <SearchIcon className="h-5 w-5" />
              </button>
            </form>
          </div>

          <div className="flex items-center gap-4">
            {auth?.user && (
                 <button
                    onClick={onSellClick}
                    className="hidden sm:flex items-center gap-2 bg-secondary text-white font-semibold px-4 py-2 rounded-md hover:bg-secondary-focus transition-all duration-300 transform hover:scale-105"
                >
                    <PlusCircleIcon className="h-5 w-5" />
                    <span>Sell</span>
                </button>
            )}

            {auth?.user ? (
              <div className="relative">
                <button onClick={() => setProfileMenuOpen(!isProfileMenuOpen)} className="flex items-center text-left">
                    <img 
                        src={auth.user.avatarUrl || 'https://i.pravatar.cc/150?u=anonymous'} 
                        alt="User Avatar"
                        className="w-9 h-9 rounded-full object-cover" 
                    />
                </button>
                {isProfileMenuOpen && (
                   <div 
                     className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5"
                     onMouseLeave={() => setProfileMenuOpen(false)}
                   >
                       <div className="px-4 py-2 border-b">
                          <p className="text-sm font-semibold text-on-surface truncate">{auth.user.name}</p>
                          <p className="text-xs text-on-surface-secondary truncate">{auth.user.email}</p>
                       </div>
                       <NavLink to="/profile" className="block px-4 py-2 text-sm text-on-surface hover:bg-gray-100" onClick={() => setProfileMenuOpen(false)}>My Listings</NavLink>
                       <NavLink to="/wishlist" className="block px-4 py-2 text-sm text-on-surface hover:bg-gray-100" onClick={() => setProfileMenuOpen(false)}>Wishlist</NavLink>
                       <NavLink to="/orders" className="block px-4 py-2 text-sm text-on-surface hover:bg-gray-100" onClick={() => setProfileMenuOpen(false)}>Order History</NavLink>
                       <div className="border-t border-gray-200 my-1"></div>
                       <button onClick={() => { auth.logout(); setProfileMenuOpen(false); }} className="w-full text-left block px-4 py-2 text-sm text-on-surface hover:bg-gray-100">
                           Logout
                       </button>
                   </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="font-semibold text-on-surface hover:text-primary">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
