
import React from 'react';
import { Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-on-surface">
            Create a new account
          </h2>
           <p className="mt-2 text-center text-sm text-on-surface-secondary">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary hover:text-primary-focus">
              Sign in
            </Link>
          </p>
        </div>
        <div className="text-center py-12 px-4 bg-surface rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-on-surface">Coming Soon!</h3>
            <p className="text-on-surface-secondary mt-2">The sign-up feature is currently under construction.</p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
