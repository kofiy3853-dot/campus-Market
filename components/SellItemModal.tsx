
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import { XIcon, SparklesIcon } from './icons/Icons';
import { generateDescription } from '../services/geminiService';

interface SellItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  productToEdit?: Product | null;
}

const SellItemModal: React.FC<SellItemModalProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [product, setProduct] = useState<Omit<Product, 'id' | 'seller' | 'comments'>>({
    name: '',
    price: 0,
    category: CATEGORIES[1],
    description: '',
    imageUrl: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setProduct(productToEdit);
    } else {
      setProduct({
        name: '', price: 0, category: CATEGORIES[1], description: '', imageUrl: '',
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) || 0 : value }));
  };

  const handleGenerateDescription = async () => {
    if (!product.name) {
        alert("Please enter a product title first.");
        return;
    }
    setIsGenerating(true);
    try {
        const desc = await generateDescription(product.name);
        setProduct(prev => ({ ...prev, description: desc }));
    } catch (error) {
        console.error(error);
        alert("Sorry, we couldn't generate a description. Please write one manually.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalProduct: Product = {
      ...(productToEdit || {}), // Keep existing fields like seller, comments if editing
      ...product,
      id: productToEdit?.id || Date.now(),
      seller: productToEdit?.seller || { name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=alice' }, // Placeholder for logged-in user
    };
    onSave(finalProduct);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-surface rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-on-surface">{productToEdit ? 'Edit Item' : 'Sell Your Item'}</h2>
          <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-200">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-on-surface-secondary">Product Title</label>
            <input type="text" name="name" id="name" value={product.name} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-on-surface-secondary">Price (GH₵)</label>
              <input type="number" name="price" id="price" value={product.price} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-on-surface-secondary">Category</label>
              <select name="category" id="category" value={product.category} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-on-surface-secondary">Image URL</label>
            <input type="text" name="imageUrl" id="imageUrl" value={product.imageUrl} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
          </div>

          <div>
            <div className="flex justify-between items-center">
                <label htmlFor="description" className="block text-sm font-medium text-on-surface-secondary">Description</label>
                <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="flex items-center gap-1 text-sm text-secondary font-semibold hover:text-secondary-focus disabled:opacity-50 disabled:cursor-not-allowed">
                    <SparklesIcon className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    {isGenerating ? 'Generating...' : 'Generate with AI'}
                </button>
            </div>
            <textarea name="description" id="description" rows={4} value={product.description} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"></textarea>
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-on-surface hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary-focus">
              {productToEdit ? 'Save Changes' : 'List Item'}
            </button>
          </div>
        </form>
      </div>
       <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default SellItemModal;
