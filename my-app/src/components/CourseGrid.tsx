import React from 'react';

interface Course {
  name: string;
  description: string;
  href: string;
  icon: string;
  color: string;
  semesters: number;
  subjects: number;
}

const CourseGrid: React.FC = () => {
  const courses: Course[] = [
    {
      name: 'BCA',
      description: 'Bachelor of Computer Applications',
      href: '/bca',
      icon: 'computer',
      color: 'bg-blue-500',
      semesters: 6,
      subjects: 40
    },
    {
      name: 'BSc',
      description: 'Bachelor of Science',
      href: '/bsc',
      icon: 'science',
      color: 'bg-green-500',
      semesters: 6,
      subjects: 45
    },
    {
      name: 'BCom',
      description: 'Bachelor of Commerce',
      href: '/bcom',
      icon: 'business',
      color: 'bg-purple-500',
      semesters: 6,
      subjects: 38
    },
    {
      name: 'BBA',
      description: 'Bachelor of Business Administration',
      href: '/bba',
      icon: 'briefcase',
      color: 'bg-orange-500',
      semesters: 6,
      subjects: 42
    },
    {
      name: 'BA',
      description: 'Bachelor of Arts',
      href: '/ba',
      icon: 'book',
      color: 'bg-pink-500',
      semesters: 6,
      subjects: 50
    }
  ];



  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explore Courses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose your course to access comprehensive study materials, notes, syllabus, 
            and question papers for all semesters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.name}
              className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
            >
              <div className={`${course.color} h-2`}></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${course.color} bg-opacity-10 rounded-lg p-3`}>
                    <div className={`${course.color} w-8 h-8 rounded-full flex items-center justify-center text-white font-bold`}>
                      {course.name.charAt(0)}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{course.description}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  Complete study resources for all {course.semesters} semesters
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{course.semesters} Semesters</span>
                  <span>{course.subjects}+ Subjects</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Study Notes
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Syllabus
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Question Papers
                  </div>
                </div>
                
                <a
                  href={course.href}
                  className="mt-6 block w-full bg-gray-900 text-white text-center py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200"
                >
                  Explore {course.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseGrid;
