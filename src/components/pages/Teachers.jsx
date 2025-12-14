/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Award, BookOpen, Users, MessageCircle } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';

export default function Teachers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState('All');

  const teachers = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialization: 'Mathematics',
      experience: '15 years',
      students: '2000+',
      rating: 4.9,
      bio: 'Expert in mathematical pedagogy and curriculum design.',
      image: '👨‍🏫',
      courses: ['Basic Teaching', 'Advanced Pedagogy'],
    },
    {
      id: 2,
      name: 'Priya Sharma',
      specialization: 'English',
      experience: '12 years',
      students: '1800+',
      rating: 4.8,
      bio: 'Passionate about literature and language learning.',
      image: '👩‍🏫',
      courses: ['Digital Education', 'Leadership & Mentoring'],
    },
    {
      id: 3,
      name: 'Amit Patel',
      specialization: 'Science',
      experience: '10 years',
      students: '1500+',
      rating: 4.7,
      bio: 'Innovative educator focused on practical science learning.',
      image: '👨‍🏫',
      courses: ['Basic Teaching', 'Digital Education'],
    },
    {
      id: 4,
      name: 'Neha Singh',
      specialization: 'Social Studies',
      experience: '13 years',
      students: '1700+',
      rating: 4.9,
      bio: 'Specializes in interactive history and geography teaching.',
      image: '👩‍🏫',
      courses: ['Advanced Pedagogy', 'Leadership & Mentoring'],
    },
    {
      id: 5,
      name: 'Vikram Desai',
      specialization: 'Physical Education',
      experience: '11 years',
      students: '1400+',
      rating: 4.6,
      bio: 'Promotes holistic development through sports and fitness.',
      image: '👨‍🏫',
      courses: ['Basic Teaching'],
    },
    {
      id: 6,
      name: 'Aisha Khan',
      specialization: 'Technology',
      experience: '9 years',
      students: '1600+',
      rating: 4.8,
      bio: 'Expert in integrating technology in education.',
      image: '👩‍🏫',
      courses: ['Digital Education', 'Advanced Pedagogy'],
    },
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSpecialization === 'All' || teacher.specialization === filterSpecialization;
    return matchesSearch && matchesFilter;
  });

  const specializations = ['All', ...new Set(teachers.map(t => t.specialization))];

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
            Meet Our Expert Teachers
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Learn from experienced educators who are passionate about transforming education.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filter */}
          <div>
            <select
              value={filterSpecialization}
              onChange={(e) => setFilterSpecialization(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredTeachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              variants={itemVariants}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Header with Image */}
              <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center text-white">
                <div className="text-6xl mb-4">{teacher.image}</div>
                <h3 className="text-2xl font-bold">{teacher.name}</h3>
                <p className="text-white/90 font-semibold">{teacher.specialization}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Bio */}
                <p className="text-gray-600 mb-4">{teacher.bio}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-semibold">EXPERIENCE</p>
                    <p className="font-bold text-dark">{teacher.experience}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-semibold">STUDENTS</p>
                    <p className="font-bold text-dark">{teacher.students}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-semibold">RATING</p>
                    <p className="font-bold text-yellow-500">{teacher.rating}⭐</p>
                  </div>
                </div>

                {/* Courses */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-2">TEACHES:</p>
                  <div className="flex flex-wrap gap-2">
                    {teacher.courses.map((course, idx) => (
                      <span key={idx} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-semibold">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-secondary transition-colors duration-200 flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Contact
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredTeachers.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-600 text-lg">No teachers found matching your criteria.</p>
          </motion.div>
        )}
      </section>

      {/* Stats Section */}
      <section className="bg-light mt-20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Users, label: 'Expert Teachers', value: '500+' },
              { icon: BookOpen, label: 'Active Students', value: '50,000+' },
              { icon: Award, label: 'Courses Offered', value: '100+' },
              { icon: MessageCircle, label: 'Success Rate', value: '95%' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="text-center"
                >
                  <Icon size={40} className="text-primary mx-auto mb-3" />
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold text-dark">{stat.value}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}