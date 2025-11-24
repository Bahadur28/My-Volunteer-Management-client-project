import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  useEffect(() => {
    document.title = 'Page Not Found - VolunteerHub';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        {/* Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-12 h-12 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        {/* Content */}
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or you entered the wrong URL.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn-primary flex items-center justify-center"
          >
            <Home size={20} className="mr-2" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary flex items-center justify-center"
          >
            Go Back
          </button>
        </div>

        {/* Additional Help */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Need Help?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
            Here are some helpful links instead:
          </p>
          <div className="grid grid-cols-1 gap-2 text-sm">
            <Link to="/need-volunteer" className="text-primary-600 dark:text-primary-400 hover:underline">
              Browse Volunteer Opportunities
            </Link>
            <Link to="/add-post" className="text-primary-600 dark:text-primary-400 hover:underline">
              Create a Volunteer Post
            </Link>
            <Link to="/manage-posts" className="text-primary-600 dark:text-primary-400 hover:underline">
              Manage Your Posts
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;