import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Github, ExternalLink, Calendar, Award } from 'lucide-react';
import { projects } from '../mock/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Showcasing impactful projects that demonstrate my skills in data science, AI, and full-stack development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300 overflow-hidden group"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Project Image/Visual */}
                <div className="relative bg-gradient-to-br from-cyan-500/10 to-purple-500/10 min-h-[300px] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
                  <div className="relative z-10 text-center p-8">
                    <div className="w-24 h-24 bg-cyan-400/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Award className="w-12 h-12 text-cyan-400" />
                    </div>
                    <h3 className="text-white font-bold text-xl">AI-Powered Platform</h3>
                    <p className="text-gray-400 mt-2">Data Visualization & Analytics</p>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <CardHeader className="p-0 mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-2xl text-white">{project.title}</CardTitle>
                        {project.featured && (
                          <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/50">
                            Featured
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{project.completedDate}</span>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-4">
                      <p className="text-gray-300 leading-relaxed">
                        {project.fullDescription}
                      </p>

                      {/* Achievements */}
                      <div>
                        <h4 className="text-white font-semibold mb-2 text-sm">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {project.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-gray-400 text-sm flex items-start gap-2">
                              <span className="text-cyan-400 mt-1">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-white font-semibold mb-2 text-sm">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <Badge
                              key={idx}
                              className="bg-[#252525] text-gray-300 border-[#333333] hover:border-cyan-400/50 hover:text-cyan-400 transition-colors"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    {project.githubUrl && (
                      <Button
                        onClick={() => window.open(project.githubUrl, '_blank')}
                        className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black font-semibold transition-all duration-300 hover:scale-105"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        View Code
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        onClick={() => window.open(project.liveUrl, '_blank')}
                        variant="outline"
                        className="flex-1 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Add More Projects CTA */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-cyan-400/30 p-8">
            <h3 className="text-2xl font-bold text-white mb-2">More Projects Coming Soon!</h3>
            <p className="text-gray-400 mb-4">
              I'm constantly working on new and exciting projects. Check back later or connect with me to learn more.
            </p>
            <Button
              onClick={() => window.open('https://github.com/Muzammil-Ahm3d', '_blank')}
              className="bg-cyan-400 hover:bg-cyan-500 text-black font-semibold"
            >
              <Github className="w-4 h-4 mr-2" />
              View All on GitHub
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;
