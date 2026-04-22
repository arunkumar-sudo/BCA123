import React from 'react';
import { BookOpenIcon, AcademicCapIcon, DocumentTextIcon } from '@heroicons/react/outline';

const Hero: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Academic Circle
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Your Complete Resource Hub for BCA, BSc, BCom, BBA & BA Courses
          </p>
          <p className="text-lg mb-12 text-blue-200 max-w-3xl mx-auto">
            Access comprehensive study materials, notes, syllabus, question papers, and exam updates 
            trusted by thousands of students across all undergraduate programs.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <BookOpenIcon className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Comprehensive Notes</h3>
              <p className="text-blue-100 text-sm">
                Well-organized study materials for all subjects and semesters
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <AcademicCapIcon className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Latest Syllabus</h3>
              <p className="text-blue-100 text-sm">
                Updated curriculum and course structures for all programs
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <DocumentTextIcon className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Question Papers</h3>
              <p className="text-blue-100 text-sm">
                Previous year papers and model question papers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
