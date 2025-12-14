/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from './variants';

export default function FadeInUp({ children, delay = 0 }) {
  return (
    <motion.div
      initial={fadeInUp.initial}
      animate={fadeInUp.animate}
      transition={{ ...fadeInUp.transition, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
