/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary/80 text-white flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants}>
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
              variants={itemVariants}
            >
              Making Teaching Aspirational
            </motion.h1>
            
            <motion.p
              className="text-xl mb-8 text-white/90 leading-relaxed"
              variants={itemVariants}
            >
              CENTA is transforming education by assessing and certifying teacher competencies, connecting educators with career opportunities and recognition.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-light transition-colors duration-200 flex items-center justify-center gap-2 group">
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-200">
                Learn More
              </button>
            </motion.div>
          </motion.div>

          {/* Right Image/Illustration */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 md:h-full flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-full h-full bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-8xl mb-4">👨‍🏫</div>
                <p className="text-white/70 text-lg">Excellence in Teaching</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
