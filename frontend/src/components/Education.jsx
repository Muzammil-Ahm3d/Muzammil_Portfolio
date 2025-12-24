import React from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education } from '../mock/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-cyan-400">Education</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Education Cards */}
        <div className="space-y-6">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-cyan-400/10 rounded-full flex items-center justify-center">
                      <GraduationCap className="w-8 h-8 text-cyan-400" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                    <p className="text-cyan-400 font-medium mb-3">{edu.institution}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {edu.startDate && `${edu.startDate} - `}{edu.endDate}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* GPA */}
                  <div className="flex-shrink-0">
                    <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-lg px-4 py-2 text-center">
                      <p className="text-xs text-gray-400 mb-1">GPA/Grade</p>
                      <p className="text-lg font-bold text-cyan-400">{edu.gpa}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
