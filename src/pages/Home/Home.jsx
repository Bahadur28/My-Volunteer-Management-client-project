import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Banner from './Banner';
import VolunteerNeeds from './VolunteerNeeds';
import Statistics from './Statistics';
import Testimonials from './Testimonials';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Banner Section */}
      <Banner />
      
      {/* Volunteer Needs Now Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Volunteer Needs Now
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover urgent volunteer opportunities with upcoming deadlines. 
              Your help can make a significant difference in these critical initiatives.
            </p>
          </motion.div>
          
          <VolunteerNeeds />
          
          <div className="text-center mt-8">
            <Link
              to="/need-volunteer"
              className="btn-primary inline-flex items-center"
            >
              View All Opportunities
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Statistics Section */}
      <Statistics />
      
      {/* Testimonials Section */}
      <Testimonials />
    </div>
  );
};

export default Home;