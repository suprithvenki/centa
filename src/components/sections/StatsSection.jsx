/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../animations/variants';

export default function StatsSection() {
  const stats = [
    { number: '50K+', label: 'Teachers Certified' },
    { number: '1000+', label: 'Partner Institutions' },
    { number: '95%', label: 'Success Rate' },
    { number: '100+', label: 'Career Paths' },
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              <motion.div
                className="text-5xl font-bold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100 }}
              >
                {stat.number}
              </motion.div>
              <p className="text-white/80 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
