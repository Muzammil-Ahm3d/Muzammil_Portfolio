import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { skills } from '../mock/portfolioData';
import { Code, Layers, Database, BarChart3, Eye, Wrench } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categoryIcons = {
    Programming: <Code className="w-5 h-5" />,
    Frontend: <Layers className="w-5 h-5" />,
    Backend: <Layers className="w-5 h-5" />,
    Database: <Database className="w-5 h-5" />,
    'Data Science': <BarChart3 className="w-5 h-5" />,
    Visualization: <Eye className="w-5 h-5" />,
    'Computer Vision': <Eye className="w-5 h-5" />,
    Tools: <Wrench className="w-5 h-5" />,
    'AI/ML': <BarChart3 className="w-5 h-5" />
  };

  const categories = ['All', ...new Set(skills.technical.map(skill => skill.category))];

  const filteredSkills = activeCategory === 'All'
    ? skills.technical
    : skills.technical.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & <span className="text-cyan-400">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Technical Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-white mb-6">Technical Skills</h3>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-cyan-400 text-black'
                    : 'bg-[#1a1a1a] text-gray-400 hover:bg-[#252525] border border-[#333333]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSkills.map((skill, index) => (
              <Card
                key={index}
                className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/10"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="text-cyan-400">
                    {categoryIcons[skill.category]}
                  </div>
                  <div>
                    <p className="text-white font-medium">{skill.name}</p>
                    <p className="text-xs text-gray-500">{skill.category}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-semibold text-white mb-6">Soft Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.soft.map((skill, index) => (
              <Badge
                key={index}
                className="bg-[#1a1a1a] text-gray-300 hover:bg-cyan-400/10 hover:text-cyan-400 border border-[#333333] hover:border-cyan-400/50 px-4 py-2 text-base transition-all duration-300"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
