import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/mock';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.pageYOffset);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = async () => {
    try {
      setDownloading(true);
      const response = await fetch(`${BACKEND_URL}/api/download-resume`);
      
      if (!response.ok) {
        throw new Error('Failed to download resume');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Abhinav_Mishra_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading resume:', error);
      alert('Failed to download resume. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden pt-20"
    >
      {/* Parallax Background Elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center space-y-8">
          {/* Greeting */}
          <div className="inline-block">
            <span className="px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-sm font-medium tracking-wide">Welcome to my portfolio</span>
          </div>

          {/* Name with 3D effect */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 transition-all duration-300 hover:scale-105"
            style={{
              transform: `translateY(${offsetY * -0.1}px)`,
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            Hi, I'm{' '}
            <span className="text-blue-900 inline-block hover:rotate-2 transition-transform duration-300">
              {portfolioData.personal.name}
            </span>
          </h1>

          {/* Title */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 font-medium max-w-3xl mx-auto">
            {portfolioData.personal.title}
          </p>

          {/* Tagline */}
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {portfolioData.personal.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <button
              onClick={handleDownloadResume}
              disabled={downloading}
              className="group px-8 py-4 bg-blue-900 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                boxShadow: '0 10px 25px rgba(30, 58, 138, 0.3)'
              }}
            >
              <Download className={`w-5 h-5 ${downloading ? 'animate-bounce' : 'group-hover:animate-bounce'}`} />
              {downloading ? 'Downloading...' : 'Download Resume'}
            </button>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 bg-white text-blue-900 border-2 border-blue-900 rounded-lg font-semibold hover:bg-blue-900 hover:text-white transform hover:-translate-y-1 transition-all duration-300 shadow-md"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-8">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-110 transition-all duration-300 group"
            >
              <Github className="w-6 h-6 text-gray-700 group-hover:text-blue-900" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-110 transition-all duration-300 group"
            >
              <Linkedin className="w-6 h-6 text-gray-700 group-hover:text-blue-900" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-110 transition-all duration-300 group"
            >
              <Mail className="w-6 h-6 text-gray-700 group-hover:text-blue-900" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-blue-900" />
      </div>
    </section>
  );
};

export default Hero;