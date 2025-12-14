/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, Users, BookOpen } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';

export default function FeaturesSection() {
  const features = [
    {
      icon: Award,
      title: 'Teacher Certification',
      description: 'Industry-recognized certifications that validate teacher competencies and expertise.',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Connect with opportunities to advance your teaching career and earn recognition.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Join thousands of educators in a vibrant community dedicated to excellence.',
    },
    {
      icon: BookOpen,
      title: 'Learning Resources',
      description: 'Access comprehensive resources to develop and enhance your teaching skills.',
    },
  ];

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Why Choose CENTA?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive solutions for teacher development and recognition
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
