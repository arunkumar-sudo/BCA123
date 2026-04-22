import React, { useState } from 'react';
import { BookOpenIcon, DocumentTextIcon, CalendarIcon } from '@heroicons/react/outline';

interface Semester {
  id: number;
  name: string;
  subjects: Subject[];
}

interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  hasNotes: boolean;
  hasSyllabus: boolean;
  hasQuestionPapers: boolean;
}

const BCA: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const semesters: Semester[] = [
    {
      id: 1,
      name: '1st Semester',
      subjects: [
        { id: 'bca101', name: 'Computer Fundamentals and MS-Office', code: 'BCA-101', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca102', name: 'Programming Principles using C', code: 'BCA-102', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca103', name: 'Digital Electronics', code: 'BCA-103', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca104', name: 'Mathematics-I', code: 'BCA-104', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca105', name: 'English Communication', code: 'BCA-105', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 2,
      name: '2nd Semester',
      subjects: [
        { id: 'bca201', name: 'Data Structures using C', code: 'BCA-201', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca202', name: 'Computer Organization', code: 'BCA-202', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca203', name: 'Operating Systems', code: 'BCA-203', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca204', name: 'Mathematics-II', code: 'BCA-204', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca205', name: 'Environmental Studies', code: 'BCA-205', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 3,
      name: '3rd Semester',
      subjects: [
        { id: 'bca301', name: 'Object Oriented Programming with C++', code: 'BCA-301', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca302', name: 'Database Management Systems', code: 'BCA-302', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca303', name: 'Web Technology', code: 'BCA-303', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca304', name: 'Numerical Methods', code: 'BCA-304', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca305', name: 'Computer Graphics', code: 'BCA-305', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 4,
      name: '4th Semester',
      subjects: [
        { id: 'bca401', name: 'Java Programming', code: 'BCA-401', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca402', name: 'Software Engineering', code: 'BCA-402', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca403', name: 'Computer Networks', code: 'BCA-403', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca404', name: 'Statistics', code: 'BCA-404', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca405', name: 'Management Accounting', code: 'BCA-405', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 5,
      name: '5th Semester',
      subjects: [
        { id: 'bca501', name: 'Python Programming', code: 'BCA-501', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca502', name: 'Artificial Intelligence', code: 'BCA-502', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca503', name: 'Cloud Computing', code: 'BCA-503', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca504', name: 'E-Commerce', code: 'BCA-504', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca505', name: 'Project Management', code: 'BCA-505', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 6,
      name: '6th Semester',
      subjects: [
        { id: 'bca601', name: 'Machine Learning', code: 'BCA-601', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca602', name: 'Cyber Security', code: 'BCA-602', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca603', name: 'Mobile Application Development', code: 'BCA-603', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca604', name: 'Big Data Analytics', code: 'BCA-604', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bca605', name: 'Project Work', code: 'BCA-605', credits: 6, hasNotes: true, hasSyllabus: true, hasQuestionPapers: false },
      ]
    },
  ];

  const selectedSemesterData = semesters.find(sem => sem.id === selectedSemester);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bachelor of Computer Applications (BCA)</h1>
          <p className="text-gray-600">
            Complete study resources for all 6 semesters. Access notes, syllabus, and question papers for each subject.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Semesters</h2>
              <div className="space-y-2">
                {semesters.map((semester) => (
                  <button
                    key={semester.id}
                    onClick={() => setSelectedSemester(semester.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      selectedSemester === semester.id
                        ? 'bg-blue-50 border-l-4 border-blue-500 text-blue-700'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="font-medium">{semester.name}</div>
                    <div className="text-sm text-gray-500">{semester.subjects.length} subjects</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedSemesterData ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {selectedSemesterData.name} Subjects
                </h2>
                <div className="space-y-4">
                  {selectedSemesterData.subjects.map((subject) => (
                    <div key={subject.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{subject.name}</h3>
                          <p className="text-sm text-gray-500">{subject.code} - {subject.credits} credits</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {subject.hasNotes && (
                          <button className="flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm hover:bg-blue-100 transition-colors">
                            <BookOpenIcon className="w-4 h-4 mr-1" />
                            Notes
                          </button>
                        )}
                        {subject.hasSyllabus && (
                          <button className="flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-md text-sm hover:bg-green-100 transition-colors">
                            <DocumentTextIcon className="w-4 h-4 mr-1" />
                            Syllabus
                          </button>
                        )}
                        {subject.hasQuestionPapers && (
                          <button className="flex items-center px-3 py-1 bg-purple-50 text-purple-700 rounded-md text-sm hover:bg-purple-100 transition-colors">
                            <CalendarIcon className="w-4 h-4 mr-1" />
                            Question Papers
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpenIcon className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Semester</h3>
                <p className="text-gray-500">Choose a semester from the left panel to view subjects and resources.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BCA;
