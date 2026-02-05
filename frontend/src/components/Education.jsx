import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-blue-900">Education</span> Journey
          </h2>
          <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-900 to-blue-300"></div>

          <div className="space-y-12">
            {portfolioData.education.map((edu, index) => (
              <div
                key={edu.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-900 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div
                    className="group bg-gradient-to-br from-white to-blue-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    {/* Icon */}
                    <div className="w-14 h-14 bg-blue-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                      {index === 0 ? (
                        <GraduationCap className="w-7 h-7 text-white" />
                      ) : (
                        <Award className="w-7 h-7 text-white" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                        {edu.degree}
                      </h3>
                      {edu.major && (
                        <p className="text-blue-900 font-semibold">{edu.major}</p>
                      )}
                      <p className="text-gray-700 font-medium">{edu.institution}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200 mt-3">
                        <span className="text-sm text-gray-600">{edu.duration}</span>
                        <span className="px-3 py-1 bg-blue-900 text-white text-sm font-semibold rounded-full">
                          {edu.grade}
                        </span>
                      </div>
                    </div>

                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500 -z-10"></div>
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;