import React from 'react';
import { Heart, BookOpen, Palette, Trophy } from 'lucide-react';
import { portfolioData } from '../data/mock';

const About = () => {
  const interestIcons = {
    Psychology: BookOpen,
    Painting: Palette,
    'Reading books': BookOpen,
    Sports: Trophy
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-blue-900">Me</span>
          </h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Professional Summary */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-blue-900" />
                <h3 className="text-2xl font-bold text-gray-900">Who I Am</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {portfolioData.about.summary}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-100">
                <p className="text-3xl font-bold text-blue-900">8.12</p>
                <p className="text-sm text-gray-600 mt-1">CGPA</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-100">
                <p className="text-3xl font-bold text-blue-900">3+</p>
                <p className="text-sm text-gray-600 mt-1">Projects</p>
              </div>
            </div>
          </div>

          {/* Right Side - Interests */}
          <div>
            <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="text-blue-900">Beyond</span> Coding
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {portfolioData.about.interests.map((interest, index) => {
                  const Icon = interestIcons[interest] || Heart;
                  return (
                    <div
                      key={index}
                      className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-2 group cursor-pointer"
                      style={{
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      <div className="flex flex-col items-center space-y-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-900 transition-colors duration-300">
                          <Icon className="w-6 h-6 text-blue-900 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <p className="text-sm font-semibold text-gray-700 text-center">
                          {interest}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div className="mt-6 bg-blue-900 text-white p-6 rounded-xl shadow-lg">
              <p className="text-sm font-medium opacity-80">Currently based in</p>
              <p className="text-xl font-bold mt-1">{portfolioData.personal.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;