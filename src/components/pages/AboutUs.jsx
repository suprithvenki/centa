/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function AboutUs() {
  return (
    <main className="pt-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.h1
          className="text-5xl font-bold text-dark mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About CENTA
        </motion.h1>

        <motion.p
          className="text-xl text-gray-600 mb-8 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          The Centre for Teacher Accreditation (CENTA) is dedicated to making teaching an aspirational profession by assessing and certifying the competencies of teachers.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-dark mb-6">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              To create a world where teaching is valued and teachers are recognized for their competence and contribution to society. We believe that quality education begins with quality educators.
            </p>
            <ul className="space-y-3">
              {['Teacher Assessment', 'Competency Certification', 'Career Development', 'Institutional Recognition'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="bg-primary/10 rounded-2xl p-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-dark mb-6">Our Values</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-dark mb-2">Excellence</h3>
                <p className="text-gray-600">We maintain the highest standards in assessment and certification.</p>
              </div>
              <div>
                <h3 className="font-bold text-dark mb-2">Integrity</h3>
                <p className="text-gray-600">Our processes are transparent and fair to all educators.</p>
              </div>
              <div>
                <h3 className="font-bold text-dark mb-2">Impact</h3>
                <p className="text-gray-600">We measure our success by the positive change in education.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
