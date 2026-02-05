import React from 'react';
import { Code2, Database, Smartphone, Layout, Users, UsersRound, Zap, Lightbulb } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Skills = () => {
  const categoryIcons = {
    Language: Code2,
    Web: Layout,
    Framework: Code2,
    Backend: Database,
    Mobile: Smartphone,
    Database: Database
  };

  const softSkillIcons = {
    Users,
    UsersRound,
    Zap,
    Lightbulb
  };

  const categories = [...new Set(portfolioData.skills.technical.map(skill => skill.category))];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Skills & <span className="text-blue-900">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A blend of technical prowess and soft skills driving innovative solutions
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <Code2 className="w-7 h-7 text-blue-900" />
            Technical Skills
          </h3>
          <div className="space-y-8">
            {categories.map((category) => {
              const Icon = categoryIcons[category] || Code2;
              const skillsInCategory = portfolioData.skills.technical.filter(
                (skill) => skill.category === category
              );
              return (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-4">
                    <Icon className="w-5 h-5 text-blue-900" />
                    <h4 className="text-lg font-semibold text-gray-700">{category}</h4>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {skillsInCategory.map((skill, index) => (
                      <div
                        key={index}
                        className="group bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer border border-gray-100"
                        style={{
                          transformStyle: 'preserve-3d',
                          perspective: '1000px'
                        }}
                      >
                        <div className="flex items-center justify-center h-full">
                          <p className="text-gray-800 font-medium text-center group-hover:text-blue-900 transition-colors duration-300">
                            {skill.name}
                          </p>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <Users className="w-7 h-7 text-blue-900" />
            Soft Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioData.skills.soft.map((skill, index) => {
              const Icon = softSkillIcons[skill.icon];
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-white to-blue-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 cursor-pointer"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: 'rotateX(0deg) rotateY(0deg)'
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;
                    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
                  }}
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      {Icon && <Icon className="w-8 h-8 text-white" />}
                    </div>
                    <p className="text-lg font-bold text-gray-900 text-center">
                      {skill.name}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;