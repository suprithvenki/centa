/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Users, Clock, ShoppingCart } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';
import { useCart } from '../../context/CartContext';
import CartPopup from './../CartPopup';

export default function Programs() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addToCart } = useCart();

  const programs = [
    {
      id: 1,
      title: 'Basic Teacher Certification',
      duration: '6 weeks',
      level: 'Beginner',
      students: '2500+',
      rating: 4.8,
      price: '₹5,000',
      actualPrice: 5000,
      description: 'Perfect for new teachers looking to establish fundamental competencies.',
      modules: [
        'Teaching Fundamentals',
        'Classroom Management',
        'Student Assessment',
        'Digital Learning Tools'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      title: 'Advanced Pedagogy',
      duration: '12 weeks',
      level: 'Intermediate',
      students: '1800+',
      rating: 4.9,
      price: '₹10,000',
      actualPrice: 10000,
      description: 'Advanced techniques for experienced educators seeking professional growth.',
      modules: [
        'Advanced Teaching Methods',
        'Inclusive Education',
        'Curriculum Design',
        'Student Psychology',
        'Assessment & Evaluation'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      title: 'Digital Education Specialist',
      duration: '10 weeks',
      level: 'Intermediate',
      students: '1200+',
      rating: 4.7,
      price: '₹8,000',
      actualPrice: 8000,
      description: 'Master online teaching and digital classroom management.',
      modules: [
        'Virtual Classroom Setup',
        'E-Learning Platforms',
        'Digital Content Creation',
        'Online Student Engagement',
        'EdTech Tools & Integration'
      ],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      title: 'Leadership & Mentoring',
      duration: '14 weeks',
      level: 'Advanced',
      students: '900+',
      rating: 5.0,
      price: '₹15,000',
      actualPrice: 15000,
      description: 'Prepare for leadership roles in educational institutions.',
      modules: [
        'Educational Leadership',
        'Team Management',
        'Mentoring Skills',
        'School Management',
        'Policy & Compliance',
        'Professional Development'
      ],
      color: 'from-orange-500 to-orange-600'
    },
  ];

  const handleAddToCart = (program) => {
    addToCart({
      id: program.id,
      title: program.title,
      price: program.price,
      duration: program.duration,
    });
    // Optional: Show a toast notification
    alert(`${program.title} added to cart!`);
  };

  return (
    <main className="pt-20 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Programs
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Choose from our carefully designed certification programs to advance your teaching career.
          </motion.p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={itemVariants}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${program.color} p-6 text-white`}>
                <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                <p className="text-white/90">{program.description}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Clock size={18} />
                      <span className="text-sm font-semibold">Duration</span>
                    </div>
                    <p className="font-bold text-dark">{program.duration}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Users size={18} />
                      <span className="text-sm font-semibold">Students</span>
                    </div>
                    <p className="font-bold text-dark">{program.students}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Star size={18} className="text-yellow-400" />
                      <span className="text-sm font-semibold">Rating</span>
                    </div>
                    <p className="font-bold text-dark">{program.rating}/5.0</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-2 font-semibold">PRICE</p>
                    <p className="font-bold text-primary text-lg">{program.price}</p>
                  </div>
                </div>

                {/* Modules */}
                <div className="mb-6">
                  <h4 className="font-bold text-dark mb-3">What You'll Learn:</h4>
                  <ul className="space-y-2">
                    {program.modules.map((module, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(program)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition-colors duration-200 flex items-center justify-center gap-2 group"
                >
                  <ShoppingCart size={20} className="group-hover:translate-x-1 transition" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-light mt-20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-4xl font-bold text-dark mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why Choose CENTA Programs?
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'Industry Recognized',
                description: 'Our certifications are valued by schools and educational institutions across India.'
              },
              {
                title: 'Expert Instructors',
                description: 'Learn from experienced educators and curriculum specialists with 10+ years experience.'
              },
              {
                title: 'Flexible Learning',
                description: 'Study at your own pace with lifetime access to course materials and resources.'
              },
              {
                title: 'Career Support',
                description: 'Get job placement assistance and career guidance from our placement team.'
              },
              {
                title: 'Affordable Pricing',
                description: 'High-quality education at reasonable prices with multiple payment options.'
              },
              {
                title: 'Community Access',
                description: 'Join a vibrant community of 50,000+ certified teachers for networking and support.'
              },
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-dark mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cart Popup */}
      <CartPopup isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </main>
  );
}