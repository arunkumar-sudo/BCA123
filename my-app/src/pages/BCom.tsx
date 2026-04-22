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

const BCom: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const semesters: Semester[] = [
    {
      id: 1,
      name: '1st Semester',
      subjects: [
        { id: 'bcom101', name: 'Financial Accounting', code: 'BCOM-101', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom102', name: 'Business Organization', code: 'BCOM-102', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom103', name: 'Business Economics', code: 'BCOM-103', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom104', name: 'Business Mathematics', code: 'BCOM-104', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom105', name: 'English Communication', code: 'BCOM-105', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 2,
      name: '2nd Semester',
      subjects: [
        { id: 'bcom201', name: 'Corporate Accounting', code: 'BCOM-201', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom202', name: 'Business Management', code: 'BCOM-202', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom203', name: 'Business Statistics', code: 'BCOM-203', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom204', name: 'Banking Theory & Practice', code: 'BCOM-204', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom205', name: 'Environmental Studies', code: 'BCOM-205', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 3,
      name: '3rd Semester',
      subjects: [
        { id: 'bcom301', name: 'Cost Accounting', code: 'BCOM-301', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom302', name: 'Income Tax Law', code: 'BCOM-302', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom303', name: 'Business Law', code: 'BCOM-303', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom304', name: 'Marketing Management', code: 'BCOM-304', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom305', name: 'Computer Applications', code: 'BCOM-305', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 4,
      name: '4th Semester',
      subjects: [
        { id: 'bcom401', name: 'Management Accounting', code: 'BCOM-401', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom402', name: 'Auditing', code: 'BCOM-402', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom403', name: 'Financial Management', code: 'BCOM-403', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom404', name: 'E-Commerce', code: 'BCOM-404', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom405', name: 'Entrepreneurship', code: 'BCOM-405', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 5,
      name: '5th Semester',
      subjects: [
        { id: 'bcom501', name: 'Advanced Accounting', code: 'BCOM-501', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom502', name: 'Corporate Law', code: 'BCOM-502', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom503', name: 'International Business', code: 'BCOM-503', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom504', name: 'Human Resource Management', code: 'BCOM-504', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom505', name: 'Research Methodology', code: 'BCOM-505', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 6,
      name: '6th Semester',
      subjects: [
        { id: 'bcom601', name: 'Strategic Management', code: 'BCOM-601', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom602', name: 'Goods and Services Tax', code: 'BCOM-602', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom603', name: 'Financial Services', code: 'BCOM-603', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom604', name: 'Business Ethics', code: 'BCOM-604', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bcom605', name: 'Project Work', code: 'BCOM-605', credits: 6, hasNotes: true, hasSyllabus: true, hasQuestionPapers: false },
      ]
    },
  ];

  const selectedSemesterData = semesters.find(sem => sem.id === selectedSemester);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bachelor of Commerce (BCom)</h1>
          <p className="text-gray-600">
            Complete study resources for all 6 semesters. Access notes, syllabus, and question papers for accounting, management, and commerce subjects.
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
                        ? 'bg-purple-50 border-l-4 border-purple-500 text-purple-700'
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

export default BCom;
