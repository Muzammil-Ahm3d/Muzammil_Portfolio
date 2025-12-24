import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Mail, MapPin, Linkedin, Github, Download, Send } from 'lucide-react';
import { personalInfo } from '../mock/portfolioData';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = () => {
  const handleDownloadResume = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}${personalInfo.resumeUrl}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Muzammil_Ahmed_CV.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading resume:', error);
    }
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-cyan-400">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
            
            <Card className="bg-[#1a1a1a] border-[#333333] hover:border-cyan-400/50 transition-all duration-300">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-white hover:text-cyan-400 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">{personalInfo.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full bg-[#1a1a1a] border border-[#333333] text-white hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full bg-[#1a1a1a] border border-[#333333] text-white hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300">
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </Button>
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">Quick Actions</h3>
            
            <Card className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-400/30">
              <CardContent className="p-8 space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="w-10 h-10 text-cyan-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">Download My Resume</h4>
                  <p className="text-gray-400 mb-4">
                    Get a comprehensive overview of my skills, experience, and achievements
                  </p>
                  <Button
                    onClick={handleDownloadResume}
                    className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-semibold transition-all duration-300 hover:scale-105"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                  </Button>
                </div>

                <div className="border-t border-[#333333] pt-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-10 h-10 text-cyan-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">Send Me an Email</h4>
                    <p className="text-gray-400 mb-4">
                      Let's discuss how we can work together
                    </p>
                    <Button
                      onClick={handleEmailClick}
                      variant="outline"
                      className="w-full border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Email Me
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
