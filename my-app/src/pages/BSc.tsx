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

const BSc: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const semesters: Semester[] = [
    {
      id: 1,
      name: '1st Semester',
      subjects: [
        { id: 'bsc101', name: 'Physics - Mechanics', code: 'BSC-PHY-101', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc102', name: 'Chemistry - Organic', code: 'BSC-CHE-102', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc103', name: 'Mathematics - Calculus', code: 'BSC-MAT-103', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc104', name: 'Computer Fundamentals', code: 'BSC-COM-104', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc105', name: 'Environmental Science', code: 'BSC-ENV-105', credits: 2, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 2,
      name: '2nd Semester',
      subjects: [
        { id: 'bsc201', name: 'Physics - Electromagnetism', code: 'BSC-PHY-201', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc202', name: 'Chemistry - Inorganic', code: 'BSC-CHE-202', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc203', name: 'Mathematics - Algebra', code: 'BSC-MAT-203', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc204', name: 'Programming with C', code: 'BSC-COM-204', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc205', name: 'English Communication', code: 'BSC-ENG-205', credits: 2, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 3,
      name: '3rd Semester',
      subjects: [
        { id: 'bsc301', name: 'Physics - Quantum Mechanics', code: 'BSC-PHY-301', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc302', name: 'Chemistry - Physical', code: 'BSC-CHE-302', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc303', name: 'Mathematics - Differential Equations', code: 'BSC-MAT-303', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc304', name: 'Data Structures', code: 'BSC-COM-304', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc305', name: 'Statistics', code: 'BSC-STA-305', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 4,
      name: '4th Semester',
      subjects: [
        { id: 'bsc401', name: 'Physics - Electronics', code: 'BSC-PHY-401', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc402', name: 'Chemistry - Analytical', code: 'BSC-CHE-402', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc403', name: 'Mathematics - Linear Algebra', code: 'BSC-MAT-403', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc404', name: 'Database Systems', code: 'BSC-COM-404', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc405', name: 'Biotechnology', code: 'BSC-BIO-405', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 5,
      name: '5th Semester',
      subjects: [
        { id: 'bsc501', name: 'Physics - Nuclear Physics', code: 'BSC-PHY-501', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc502', name: 'Chemistry - Organic Synthesis', code: 'BSC-CHE-502', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc503', name: 'Mathematics - Complex Analysis', code: 'BSC-MAT-503', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc504', name: 'Web Development', code: 'BSC-COM-504', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc505', name: 'Research Methodology', code: 'BSC-RES-505', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 6,
      name: '6th Semester',
      subjects: [
        { id: 'bsc601', name: 'Physics - Solid State', code: 'BSC-PHY-601', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc602', name: 'Chemistry - Polymer Chemistry', code: 'BSC-CHE-602', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc603', name: 'Mathematics - Numerical Methods', code: 'BSC-MAT-603', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc604', name: 'Machine Learning', code: 'BSC-COM-604', credits: 3, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'bsc605', name: 'Project Work', code: 'BSC-PRJ-605', credits: 5, hasNotes: true, hasSyllabus: true, hasQuestionPapers: false },
      ]
    },
  ];

  const selectedSemesterData = semesters.find(sem => sem.id === selectedSemester);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bachelor of Science (BSc)</h1>
          <p className="text-gray-600">
            Complete study resources for all 6 semesters. Access notes, syllabus, and question papers for Physics, Chemistry, Mathematics, and Computer Science subjects.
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
                        ? 'bg-green-50 border-l-4 border-green-500 text-green-700'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="font-medium">{semester.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedSemesterData ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {selectedSemesterData.name}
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
                <p className="text-gray-500">Choose a semester from the left panel to view subjects.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BSc;
