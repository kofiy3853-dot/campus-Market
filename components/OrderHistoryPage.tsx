// Implement a placeholder for the OrderHistoryPage component
import React from 'react';

const OrderHistoryPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-on-surface mb-6">Order History</h1>
      <div className="text-center py-16 px-4 bg-surface rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-on-surface">No orders yet.</h3>
        <p className="text-on-surface-secondary mt-2">This feature is coming soon!</p>
      </div>
    </div>
  );
};

export default OrderHistoryPage;
