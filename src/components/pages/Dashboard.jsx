/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Award, Clock, Settings, LogOut, Bell } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/variants';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [userProfile] = useState({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    specialization: 'Mathematics',
    joinDate: 'January 2024',
    photo: '👩‍🏫',
  });

  const stats = [
    { icon: Clock, label: 'Hours Learned', value: '240', color: 'bg-blue-500' },
    { icon: Award, label: 'Certifications', value: '3', color: 'bg-green-500' },
    { icon: TrendingUp, label: 'Current Score', value: '92%', color: 'bg-purple-500' },
    { icon: BarChart3, label: 'Progress', value: '85%', color: 'bg-orange-500' },
  ];

  const enrolledCourses = [
    {
      id: 1,
      title: 'Basic Teacher Certification',
      progress: 75,
      status: 'In Progress',
      dueDate: '2025-02-15',
      modules: '6/8 completed'
    },
    {
      id: 2,
      title: 'Digital Education Specialist',
      progress: 45,
      status: 'In Progress',
      dueDate: '2025-03-30',
      modules: '4/10 completed'
    },
    {
      id: 3,
      title: 'Advanced Pedagogy',
      progress: 100,
      status: 'Completed',
      completedDate: '2024-12-01',
      modules: '12/12 completed'
    },
  ];

  const achievements = [
    { icon: '🎖️', title: 'Quick Learner', description: 'Completed course in less than 60 days' },
    { icon: '⭐', title: 'High Scorer', description: 'Scored 90% or above in all assessments' },
    { icon: '🏆', title: 'Consistency', description: 'Logged in 30 consecutive days' },
    { icon: '📚', title: 'Knowledge Seeker', description: 'Completed 3 certifications' },
  ];

  const recentActivity = [
    { date: '2025-01-10', activity: 'Completed Module 6 - Classroom Assessment' },
    { date: '2025-01-09', activity: 'Submitted Assignment: Digital Learning Tools' },
    { date: '2025-01-08', activity: 'Watched Lecture: Inclusive Education' },
    { date: '2025-01-07', activity: 'Earned Badge: High Scorer' },
    { date: '2025-01-06', activity: 'Started Course: Digital Education Specialist' },
  ];

  return (
    <main className="pt-20 pb-20 bg-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Profile */}
        <motion.div
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-6xl">{userProfile.photo}</div>
            <div className="flex-grow text-center md:text-left">
              <h1 className="text-3xl font-bold text-dark mb-2">{userProfile.name}</h1>
              <p className="text-gray-600 mb-1">{userProfile.email}</p>
              <p className="text-gray-600 mb-3">Specialization: {userProfile.specialization}</p>
              <p className="text-sm text-gray-500">Member since {userProfile.joinDate}</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors">
                <Settings size={20} />
                Settings
              </button>
              <button className="flex items-center gap-2 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors">
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-dark">{stat.value}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex gap-4 mb-8 border-b border-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'courses', label: 'My Courses' },
            { id: 'achievements', label: 'Achievements' },
            { id: 'activity', label: 'Activity' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Current Learning */}
              <div className="lg:col-span-2">
                <motion.div
                  className="bg-white rounded-xl shadow-lg p-8"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                >
                  <h2 className="text-2xl font-bold text-dark mb-6">Current Learning</h2>
                  {enrolledCourses.slice(0, 2).map((course) => (
                    <motion.div
                      key={course.id}
                      variants={itemVariants}
                      className="mb-6 pb-6 border-b border-gray-200 last:border-b-0"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-dark">{course.title}</h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                          {course.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{course.modules}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>{course.progress}% Complete</span>
                        <span>Due: {course.dueDate}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Next Steps */}
              <motion.div
                className="bg-white rounded-xl shadow-lg p-8"
                variants={itemVariants}
                initial="initial"
                animate="animate"
              >
                <h3 className="text-xl font-bold text-dark mb-6 flex items-center gap-2">
                  <Bell size={24} className="text-primary" />
                  Next Steps
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <p className="font-semibold text-dark text-sm">Complete Module 7</p>
                    <p className="text-xs text-gray-600">Basic Teacher Certification</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <p className="font-semibold text-dark text-sm">Submit Assignment</p>
                    <p className="text-xs text-gray-600">Digital Education - Due in 3 days</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <p className="font-semibold text-dark text-sm">Take Assessment</p>
                    <p className="text-xs text-gray-600">Module 5 Quiz</p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* My Courses Tab */}
          {activeTab === 'courses' && (
            <motion.div
              className="bg-white rounded-xl shadow-lg p-8"
              variants={containerVariants}
              initial="initial"
              animate="animate"
            >
              <h2 className="text-2xl font-bold text-dark mb-6">All Enrolled Courses</h2>
              {enrolledCourses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  className="mb-6 pb-6 border-b border-gray-200 last:border-b-0"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-dark text-lg">{course.title}</h3>
                    <span className={`px-3 py-1 text-xs rounded-full font-semibold ${
                      course.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {course.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{course.modules}</p>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                    <div
                      className="bg-primary h-3 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{course.progress}% Complete</span>
                    <span>
                      {course.status === 'Completed'
                        ? `Completed: ${course.completedDate}`
                        : `Due: ${course.dueDate}`}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <motion.div
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow"
                >
                  <div className="text-5xl mb-4">{achievement.icon}</div>
                  <h3 className="font-bold text-dark text-lg mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <motion.div
              className="bg-white rounded-xl shadow-lg p-8"
              variants={containerVariants}
              initial="initial"
              animate="animate"
            >
              <h2 className="text-2xl font-bold text-dark mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-start gap-4 p-4 bg-light rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-dark">{item.activity}</p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </main>
  );
}