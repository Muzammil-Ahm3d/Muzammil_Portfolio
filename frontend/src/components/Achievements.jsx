import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Trophy, Calendar, ExternalLink } from 'lucide-react';
import { certifications, achievements } from '../mock/portfolioData';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & <span className="text-cyan-400">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-semibold text-white">Certifications</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <Card
                  key={cert.id}
                  className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">{cert.name}</h4>
                        <p className="text-gray-400 text-sm">{cert.issuer}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/50 flex-shrink-0">
                          {cert.date}
                        </Badge>
                        {cert.driveLink && (
                          <a
                            href={cert.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-semibold text-white">Achievements</h3>
            </div>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-cyan-400/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Trophy className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">{achievement.title}</h4>
                        <p className="text-gray-400 text-sm mb-2">{achievement.organization}</p>
                        <p className="text-gray-300 text-sm mb-2">{achievement.description}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{achievement.date}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
