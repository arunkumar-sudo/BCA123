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

const BA: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const semesters: Semester[] = [
    {
      id: 1,
      name: '1st Semester',
      subjects: [
        { id: 'ba101', name: 'English Literature', code: 'BA-ENG-101', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba102', name: 'History of India', code: 'BA-HIS-102', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba103', name: 'Political Science', code: 'BA-POL-103', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba104', name: 'Economics', code: 'BA-ECO-104', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba105', name: 'Sociology', code: 'BA-SOC-105', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 2,
      name: '2nd Semester',
      subjects: [
        { id: 'ba201', name: 'English Poetry', code: 'BA-ENG-201', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba202', name: 'World History', code: 'BA-HIS-202', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba203', name: 'International Relations', code: 'BA-POL-203', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba204', name: 'Microeconomics', code: 'BA-ECO-204', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba205', name: 'Social Anthropology', code: 'BA-SOC-205', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 3,
      name: '3rd Semester',
      subjects: [
        { id: 'ba301', name: 'English Drama', code: 'BA-ENG-301', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba302', name: 'Modern Indian History', code: 'BA-HIS-302', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba303', name: 'Political Theory', code: 'BA-POL-303', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba304', name: 'Macroeconomics', code: 'BA-ECO-304', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba305', name: 'Social Psychology', code: 'BA-SOC-305', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 4,
      name: '4th Semester',
      subjects: [
        { id: 'ba401', name: 'English Prose', code: 'BA-ENG-401', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba402', name: 'Ancient History', code: 'BA-HIS-402', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba403', name: 'Public Administration', code: 'BA-POL-403', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba404', name: 'Development Economics', code: 'BA-ECO-404', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba405', name: 'Cultural Studies', code: 'BA-SOC-405', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 5,
      name: '5th Semester',
      subjects: [
        { id: 'ba501', name: 'American Literature', code: 'BA-ENG-501', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba502', name: 'Medieval History', code: 'BA-HIS-502', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba503', name: 'Comparative Politics', code: 'BA-POL-503', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba504', name: 'International Economics', code: 'BA-ECO-504', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba505', name: 'Gender Studies', code: 'BA-SOC-505', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
      ]
    },
    {
      id: 6,
      name: '6th Semester',
      subjects: [
        { id: 'ba601', name: 'Postcolonial Literature', code: 'BA-ENG-601', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba602', name: 'Contemporary World', code: 'BA-HIS-602', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba603', name: 'Human Rights', code: 'BA-POL-603', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba604', name: 'Environmental Economics', code: 'BA-ECO-604', credits: 4, hasNotes: true, hasSyllabus: true, hasQuestionPapers: true },
        { id: 'ba605', name: 'Research Project', code: 'BA-PRJ-605', credits: 6, hasNotes: true, hasSyllabus: true, hasQuestionPapers: false },
      ]
    },
  ];

  const selectedSemesterData = semesters.find(sem => sem.id === selectedSemester);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bachelor of Arts (BA)</h1>
          <p className="text-gray-600">
            Complete study resources for all 6 semesters. Access notes, syllabus, and question papers for literature, history, political science, economics, and sociology subjects.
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
                        ? 'bg-pink-50 border-l-4 border-pink-500 text-pink-700'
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

export default BA;
