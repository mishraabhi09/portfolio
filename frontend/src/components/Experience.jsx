import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Work <span className="text-blue-900">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <div
              key={exp.id}
              className="group relative bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Company Logo/Icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="pt-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-xl text-blue-900 font-semibold mb-2">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800 mb-3">Key Responsibilities & Achievements:</h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-gray-700 hover:text-gray-900 transition-colors duration-200"
                      >
                        <span className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="leading-relaxed">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-blue-100 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;