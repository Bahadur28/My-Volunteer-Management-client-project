import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Clock, Award } from 'lucide-react';

const Statistics = () => {
  const stats = [
    {
      icon: Users,
      number: '2,500+',
      label: 'Active Volunteers',
      description: 'Join our growing community of dedicated volunteers'
    },
    {
      icon: Heart,
      number: '150+',
      label: 'Projects Completed',
      description: 'Successfully delivered community projects and initiatives'
    },
    {
      icon: Clock,
      number: '10,000+',
      label: 'Hours Contributed',
      description: 'Countless hours of volunteer work making a difference'
    },
    {
      icon: Award,
      number: '50+',
      label: 'Partner Organizations',
      description: 'Collaborating with trusted organizations worldwide'
    }
  ];

  return (
    <section className="py-16 bg-primary-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Making a Real Impact
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our volunteers and partners have created meaningful change in communities around the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-lg">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </h3>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {stat.label}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;