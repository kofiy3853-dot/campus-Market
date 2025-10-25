// Define shared constants for the application.
import { Product } from './types';

export const CATEGORIES: string[] = [
  'All',
  'Textbooks',
  'Electronics',
  'Furniture',
  'Clothing',
  'Dorm Essentials',
  'Other',
];

export const INITIAL_PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Introduction to Algorithms, 3rd Edition',
        price: 45.00,
        category: 'Textbooks',
        description: 'Classic algorithms textbook by CLRS. Barely used, in excellent condition with no highlighting. A must-have for any computer science student.',
        imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        seller: { name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=alice' },
        comments: [
            { author: 'Jane Doe', text: 'Is this still available?', date: '2024-07-28' },
            { author: 'Alice Johnson', text: 'Yes it is!', date: '2024-07-29' }
        ]
    },
    {
        id: 2,
        name: 'Noise-Cancelling Headphones',
        price: 80.00,
        category: 'Electronics',
        description: 'Sony WH-1000XM3 headphones. Great for studying in noisy cafes or dorms. Works perfectly, comes with original case and cables. Minor scuffs on the side.',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        seller: { name: 'Bob Williams', avatarUrl: 'https://i.pravatar.cc/150?u=bob' }
    },
    {
        id: 3,
        name: 'Ergonomic Desk Chair',
        price: 75.00,
        category: 'Furniture',
        description: 'Comfortable office chair with adjustable height and lumbar support. Perfect for long study sessions. Selling because I\'m graduating. No stains or tears.',
        imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
        seller: { name: 'Charlie Brown', avatarUrl: 'https://i.pravatar.cc/150?u=charlie' }
    },
    {
        id: 4,
        name: 'Vintage University Sweatshirt',
        price: 25.00,
        category: 'Clothing',
        description: 'Cozy, retro university sweatshirt (Size L). Soft and perfectly worn-in. Great for showing school spirit on chilly days. From a smoke-free home.',
        imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6d5f9650d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1072&q=80',
        seller: { name: 'Diana Prince', avatarUrl: 'https://i.pravatar.cc/150?u=diana' }
    },
     {
        id: 5,
        name: 'Mini Fridge for Dorm Room',
        price: 50.00,
        category: 'Dorm Essentials',
        description: 'Compact mini fridge, perfect for keeping snacks and drinks cool in your room. Cleaned and works great. Has a small freezer compartment too.',
        imageUrl: 'https://images.unsplash.com/photo-1633511479835-5feb49976074?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80',
        seller: { name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=alice' }
    },
    {
        id: 6,
        name: 'Portable Bluetooth Speaker',
        price: 30.00,
        category: 'Electronics',
        description: 'JBL Go 2 speaker. Super portable with great sound for its size. Waterproof, so it\'s perfect for trips or just hanging out. Comes with charging cable.',
        imageUrl: 'https://images.unsplash.com/photo-1589100388856-748a0a5302f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        seller: { name: 'Eve Adams', avatarUrl: 'https://i.pravatar.cc/150?u=eve' }
    },
];