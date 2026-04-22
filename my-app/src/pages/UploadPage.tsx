import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';
import UploadComponent from '../components/UploadComponent';
import { 
  DocumentArrowUpIcon, 
  ArrowLeftIcon,
  FolderIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const UploadPage: React.FC = () => {
  const auth = useContext(AuthContext);

  const courses = [
    { id: 'bca', name: 'BCA', fullName: 'Bachelor of Computer Applications', color: 'bg-blue-600' },
    { id: 'bba', name: 'BBA', fullName: 'Bachelor of Business Administration', color: 'bg-orange-600' },
    { id: 'ba', name: 'BA', fullName: 'Bachelor of Arts', color: 'bg-pink-600' },
    { id: 'bcom', name: 'BCom', fullName: 'Bachelor of Commerce', color: 'bg-purple-600' },
    { id: 'bsc', name: 'BSc', fullName: 'Bachelor of Science', color: 'bg-green-600' },
  ];

  const semesters = [1, 2, 3, 4, 5, 6];

  const handleFileUpload = (files: File[], type: 'notes' | 'question-papers', description: string) => {
    if (auth) {
      files.forEach(file => {
        const newFile = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: file.name,
          type,
          subjectId: 'demo-subject',
          subjectName: 'Demo Subject',
          courseName: 'demo-course',
          semester: 'demo-semester',
          size: file.size,
          uploadDate: new Date().toISOString(),
          description,
          fileUrl: URL.createObjectURL(file)
        };
        auth.setUploadedFiles(prev => [...prev, newFile]);
      });
      alert(`Successfully uploaded ${files.length} ${type}!`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Upload Study Materials</h1>
              <p className="text-gray-600 mt-1">Share your notes and question papers with fellow students</p>
            </div>
            <Link
              to="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors flex items-center"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Files</h2>
                
                {/* Course Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Course
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {courses.map((course) => (
                      <button
                        key={course.id}
                        className={`${course.color} text-white px-3 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity`}
                      >
                        {course.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Semester Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Semester
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {semesters.map((semester) => (
                      <button
                        key={semester}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Sem {semester}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Upload Components */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                    <DocumentArrowUpIcon className="h-5 w-5 mr-2" />
                    Upload Study Notes
                  </h3>
                  <UploadComponent
                    onUpload={(files, description) => handleFileUpload(files, 'notes', description)}
                    type="notes"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                    <DocumentArrowUpIcon className="h-5 w-5 mr-2" />
                    Upload Question Papers
                  </h3>
                  <UploadComponent
                    onUpload={(files, description) => handleFileUpload(files, 'question-papers', description)}
                    type="question-papers"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <FolderIcon className="h-5 w-5 mr-2" />
                Upload Guidelines
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">+</span>
                  Only PDF, DOC, DOCX, PPT, PPTX files allowed
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">+</span>
                  Maximum file size: 10MB per file
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">+</span>
                  Files should be clear and readable
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">+</span>
                  Add proper descriptions for better search
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">×</span>
                  No copyrighted materials without permission
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <AcademicCapIcon className="h-5 w-5 mr-2" />
                Recent Uploads
              </h3>
              <div className="space-y-3">
                {auth?.uploadedFiles.slice(-5).reverse().map((file) => (
                  <div key={file.id} className="border-l-4 border-blue-500 pl-3">
                    <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {file.type === 'notes' ? 'Notes' : 'Question Paper'} 
                      {' · '}
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ))}
                {(!auth?.uploadedFiles || auth.uploadedFiles.length === 0) && (
                  <p className="text-sm text-gray-500">No uploads yet</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
