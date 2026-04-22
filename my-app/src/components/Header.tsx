import React, { useState } from 'react';
import { MenuIcon, XIcon, BookOpenIcon, SearchIcon } from '@heroicons/react/outline';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const courses = [
    { name: 'BCA', href: '/bca' },
    { name: 'BSc', href: '/bsc' },
    { name: 'BCom', href: '/bcom' },
    { name: 'BBA', href: '/bba' },
    { name: 'BA', href: '/ba' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <BookOpenIcon className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Academic Circle</span>
            </div>
            <nav className="hidden md:ml-10 md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Home
              </a>
              <div className="relative group">
                <button className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium flex items-center">
                  Courses
                  <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    {courses.map((course) => (
                      <a
                        key={course.name}
                        href={course.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {course.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <a href="/notes" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Notes
              </a>
              <a href="/syllabus" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Syllabus
              </a>
              <a href="/question-papers" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Question Papers
              </a>
            </nav>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <SearchIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="/" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
              Home
            </a>
            {courses.map((course) => (
              <a
                key={course.name}
                href={course.href}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
              >
                {course.name}
              </a>
            ))}
            <a href="/notes" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
              Notes
            </a>
            <a href="/syllabus" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
              Syllabus
            </a>
            <a href="/question-papers" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
              Question Papers
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
