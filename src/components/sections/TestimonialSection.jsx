/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';

export default function TestimonialSection() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'High School Teacher',
      image: '👩‍🏫',
      quote: 'CENTA certification transformed my teaching career. The recognition and opportunities that followed have been incredible.',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Education Administrator',
      image: '👨‍💼',
      quote: 'Our institution partnered with CENTA to improve teacher quality. The results have been outstanding.',
    },
    {
      name: 'Ananya Patel',
      role: 'Educator & Mentor',
      image: '👩‍🏫',
      quote: 'The comprehensive assessment framework helped me identify my strengths and areas for growth.',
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
            What Teachers Say
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from educators transformed by CENTA
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-dark">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic">"{testimonial.quote}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
