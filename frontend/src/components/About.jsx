import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo } from '../mock/portfolioData';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Quick Info Cards */}
          <motion.div variants={cardVariants}>
            <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-16 h-16 bg-cyan-400/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MapPin className="w-8 h-8 text-cyan-400" />
                  </motion.div>
                  <h3 className="text-white font-semibold mb-2">Location</h3>
                  <p className="text-gray-400">{personalInfo.location}</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={cardVariants}>
            <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-16 h-16 bg-cyan-400/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Briefcase className="w-8 h-8 text-cyan-400" />
                  </motion.div>
                  <h3 className="text-white font-semibold mb-2">Current Role</h3>
                  <p className="text-gray-400">Project Manager</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={cardVariants}>
            <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <motion.div 
                    className="w-16 h-16 bg-cyan-400/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <GraduationCap className="w-8 h-8 text-cyan-400" />
                  </motion.div>
                  <h3 className="text-white font-semibold mb-2">Education</h3>
                  <p className="text-gray-400">CS & Data Science</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* About Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Card className="bg-[#1a1a1a] border-[#333333]">
            <CardContent className="p-8">
              <p className="text-gray-300 leading-relaxed text-lg">
                {personalInfo.about}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
