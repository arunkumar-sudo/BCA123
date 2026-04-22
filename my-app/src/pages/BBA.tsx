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

const BBA: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const semesters: Semester[] = [
    {
      id: 1,
      name: '1st Semester',
      subjects: [
        { id: 'bba101', name: 'Principles of Management', code: 'BBA-101', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba102', name: 'Business Communication', code: 'BBA-102', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba103', name: 'Business Economics', code: 'BBA-103', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba104', name: 'Financial Accounting', code: 'BBA-104', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba105', name: 'Quantitative Techniques', code: 'BBA-105', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 2,
      name: '2nd Semester',
      subjects: [
        { id: 'bba201', name: 'Organizational Behavior', code: 'BBA-201', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba202', name: 'Business Mathematics', code: 'BBA-202', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba203', name: 'Business Law', code: 'BBA-203', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba204', name: 'Marketing Management', code: 'BBA-204', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba205', name: 'Computer Applications', code: 'BBA-205', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 3,
      name: '3rd Semester',
      subjects: [
        { id: 'bba301', name: 'Human Resource Management', code: 'BBA-301', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba302', name: 'Financial Management', code: 'BBA-302', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba303', name: 'Production Management', code: 'BBA-303', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba304', name: 'Business Statistics', code: 'BBA-304', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba305', name: 'Entrepreneurship', code: 'BBA-305', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 4,
      name: '4th Semester',
      subjects: [
        { id: 'bba401', name: 'Operations Management', code: 'BBA-401', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba402', name: 'International Business', code: 'BBA-402', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba403', name: 'Consumer Behavior', code: 'BBA-403', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba404', name: 'Management Information Systems', code: 'BBA-404', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba405', name: 'Business Ethics', code: 'BBA-405', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 5,
      name: '5th Semester',
      subjects: [
        { id: 'bba501', name: 'Strategic Management', code: 'BBA-501', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba502', name: 'Project Management', code: 'BBA-502', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba503', name: 'Supply Chain Management', code: 'BBA-503', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba504', name: 'E-Commerce', code: 'BBA-504', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba505', name: 'Research Methodology', code: 'BBA-505', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 6,
      name: '6th Semester',
      subjects: [
        { id: 'bba601', name: 'Leadership & Change Management', code: 'BBA-601', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba602', name: 'Digital Marketing', code: 'BBA-602', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba603', name: 'Business Analytics', code: 'BBA-603', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba604', name: 'Corporate Governance', code: 'BBA-604', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bba605', name: 'Project Work', code: 'BBA-605', credits: 6, hasNotes: true, hasSyllabus: true, hasQuestionPapers: false },
      ]
    },
  ];

  const selectedSemesterData = semesters.find(sem => sem.id === selectedSemester);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bachelor of Business Administration (BBA)</h1>
          <p className="text-gray-600">
            Complete study resources for all 6 semesters. Access notes, syllabus, and question papers for management, marketing, and business subjects.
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
                        ? 'bg-orange-50 border-l-4 border-orange-500 text-orange-700'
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

export default BBA;
