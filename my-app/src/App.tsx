import { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login.tsx';
import EventsPage from './pages/Events.tsx';
import UploadComponent from './components/UploadComponent.tsx';


// Authentication Context
interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  uploadedFiles: UploadedFile[];
  setUploadedFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage for uploaded files (simulating database)
interface UploadedFile {
  id: string;
  name: string;
  type: 'notes' | 'question-papers';
  subjectId: string;
  subjectName: string;
  courseName: string;
  semester: string;
  size: number;
  uploadDate: string;
  description: string;
  fileUrl: string; // In real app, this would be actual file URL
}

// Sample subject data for each course
const courseSubjects: { [key: string]: { [key: string]: Array<{ id: string; name: string; code: string; credits: number }> } } = {
  bca: {
    '1': [
      { id: 'bca101', name: 'Computer Fundamentals and MS-Office', code: 'BCA-101', credits: 4 },
      { id: 'bca102', name: 'Programming Principles using C', code: 'BCA-102', credits: 4 },
      { id: 'bca103', name: 'Digital Electronics', code: 'BCA-103', credits: 4 },
      { id: 'bca104', name: 'Mathematics-I', code: 'BCA-104', credits: 4 },
      { id: 'bca105', name: 'English Communication', code: 'BCA-105', credits: 3 },
    ],
    '2': [
      { id: 'bca201', name: 'Data Structures using C', code: 'BCA-201', credits: 4 },
      { id: 'bca202', name: 'Computer Organization', code: 'BCA-202', credits: 4 },
      { id: 'bca203', name: 'Operating Systems', code: 'BCA-203', credits: 4 },
      { id: 'bca204', name: 'Mathematics-II', code: 'BCA-204', credits: 4 },
      { id: 'bca205', name: 'Environmental Studies', code: 'BCA-205', credits: 3 },
    ],
    '3': [
      { id: 'bca301', name: 'Object Oriented Programming with C++', code: 'BCA-301', credits: 4 },
      { id: 'bca302', name: 'Database Management Systems', code: 'BCA-302', credits: 4 },
      { id: 'bca303', name: 'Web Technology', code: 'BCA-303', credits: 4 },
      { id: 'bca304', name: 'Numerical Methods', code: 'BCA-304', credits: 4 },
      { id: 'bca305', name: 'Computer Graphics', code: 'BCA-305', credits: 4 },
    ],
    '4': [
      { id: 'bca401', name: 'Java Programming', code: 'BCA-401', credits: 4 },
      { id: 'bca402', name: 'Software Engineering', code: 'BCA-402', credits: 4 },
      { id: 'bca403', name: 'Computer Networks', code: 'BCA-403', credits: 4 },
      { id: 'bca404', name: 'Statistics', code: 'BCA-404', credits: 4 },
      { id: 'bca405', name: 'Management Accounting', code: 'BCA-405', credits: 4 },
    ],
    '5': [
      { id: 'bca501', name: 'Python Programming', code: 'BCA-501', credits: 4 },
      { id: 'bca502', name: 'Artificial Intelligence', code: 'BCA-502', credits: 4 },
      { id: 'bca503', name: 'Cloud Computing', code: 'BCA-503', credits: 4 },
      { id: 'bca504', name: 'E-Commerce', code: 'BCA-504', credits: 4 },
      { id: 'bca505', name: 'Project Management', code: 'BCA-505', credits: 4 },
    ],
    '6': [
      { id: 'bca601', name: 'Machine Learning', code: 'BCA-601', credits: 4 },
      { id: 'bca602', name: 'Cyber Security', code: 'BCA-602', credits: 4 },
      { id: 'bca603', name: 'Mobile Application Development', code: 'BCA-603', credits: 4 },
      { id: 'bca604', name: 'Big Data Analytics', code: 'BCA-604', credits: 4 },
      { id: 'bca605', name: 'Project Work', code: 'BCA-605', credits: 6 },
    ],
  },
  bsc: {
    '1': [
      { id: 'bsc101', name: 'Physics - Mechanics', code: 'BSC-PHY-101', credits: 4 },
      { id: 'bsc102', name: 'Chemistry - Organic', code: 'BSC-CHE-102', credits: 4 },
      { id: 'bsc103', name: 'Mathematics - Calculus', code: 'BSC-MAT-103', credits: 4 },
      { id: 'bsc104', name: 'Computer Fundamentals', code: 'BSC-COM-104', credits: 3 },
      { id: 'bsc105', name: 'Environmental Science', code: 'BSC-ENV-105', credits: 2 },
    ],
    '2': [
      { id: 'bsc201', name: 'Physics - Electromagnetism', code: 'BSC-PHY-201', credits: 4 },
      { id: 'bsc202', name: 'Chemistry - Inorganic', code: 'BSC-CHE-202', credits: 4 },
      { id: 'bsc203', name: 'Mathematics - Algebra', code: 'BSC-MAT-203', credits: 4 },
      { id: 'bsc204', name: 'Programming with C', code: 'BSC-COM-204', credits: 3 },
      { id: 'bsc205', name: 'English Communication', code: 'BSC-ENG-205', credits: 2 },
    ],
    '3': [
      { id: 'bsc301', name: 'Physics - Quantum Mechanics', code: 'BSC-PHY-301', credits: 4 },
      { id: 'bsc302', name: 'Chemistry - Physical', code: 'BSC-CHE-302', credits: 4 },
      { id: 'bsc303', name: 'Mathematics - Differential Equations', code: 'BSC-MAT-303', credits: 4 },
      { id: 'bsc304', name: 'Data Structures', code: 'BSC-COM-304', credits: 3 },
      { id: 'bsc305', name: 'Statistics', code: 'BSC-STA-305', credits: 3 },
    ],
    '4': [
      { id: 'bsc401', name: 'Physics - Electronics', code: 'BSC-PHY-401', credits: 4 },
      { id: 'bsc402', name: 'Chemistry - Analytical', code: 'BSC-CHE-402', credits: 4 },
      { id: 'bsc403', name: 'Mathematics - Linear Algebra', code: 'BSC-MAT-403', credits: 4 },
      { id: 'bsc404', name: 'Database Systems', code: 'BSC-COM-404', credits: 3 },
      { id: 'bsc405', name: 'Biotechnology', code: 'BSC-BIO-405', credits: 3 },
    ],
    '5': [
      { id: 'bsc501', name: 'Physics - Nuclear Physics', code: 'BSC-PHY-501', credits: 4 },
      { id: 'bsc502', name: 'Chemistry - Organic Synthesis', code: 'BSC-CHE-502', credits: 4 },
      { id: 'bsc503', name: 'Mathematics - Complex Analysis', code: 'BSC-MAT-503', credits: 4 },
      { id: 'bsc504', name: 'Web Development', code: 'BSC-COM-504', credits: 3 },
      { id: 'bsc505', name: 'Research Methodology', code: 'BSC-RES-505', credits: 3 },
    ],
    '6': [
      { id: 'bsc601', name: 'Physics - Solid State', code: 'BSC-PHY-601', credits: 4 },
      { id: 'bsc602', name: 'Chemistry - Polymer Chemistry', code: 'BSC-CHE-602', credits: 4 },
      { id: 'bsc603', name: 'Mathematics - Numerical Methods', code: 'BSC-MAT-603', credits: 4 },
      { id: 'bsc604', name: 'Machine Learning', code: 'BSC-COM-604', credits: 3 },
      { id: 'bsc605', name: 'Research Project', code: 'BSC-PRJ-605', credits: 5 },
    ],
  },
  bcom: {
    '1': [
      { id: 'bcom101', name: 'Financial Accounting', code: 'BCOM-101', credits: 4 },
      { id: 'bcom102', name: 'Business Organization', code: 'BCOM-102', credits: 4 },
      { id: 'bcom103', name: 'Business Economics', code: 'BCOM-103', credits: 4 },
      { id: 'bcom104', name: 'Business Mathematics', code: 'BCOM-104', credits: 4 },
      { id: 'bcom105', name: 'English Communication', code: 'BCOM-105', credits: 3 },
    ],
    '2': [
      { id: 'bcom201', name: 'Corporate Accounting', code: 'BCOM-201', credits: 4 },
      { id: 'bcom202', name: 'Business Management', code: 'BCOM-202', credits: 4 },
      { id: 'bcom203', name: 'Business Statistics', code: 'BCOM-203', credits: 4 },
      { id: 'bcom204', name: 'Banking Theory & Practice', code: 'BCOM-204', credits: 4 },
      { id: 'bcom205', name: 'Environmental Studies', code: 'BCOM-205', credits: 3 },
    ],
    '3': [
      { id: 'bcom301', name: 'Cost Accounting', code: 'BCOM-301', credits: 4 },
      { id: 'bcom302', name: 'Income Tax Law', code: 'BCOM-302', credits: 4 },
      { id: 'bcom303', name: 'Business Law', code: 'BCOM-303', credits: 4 },
      { id: 'bcom304', name: 'Marketing Management', code: 'BCOM-304', credits: 4 },
      { id: 'bcom305', name: 'Computer Applications', code: 'BCOM-305', credits: 4 },
    ],
    '4': [
      { id: 'bcom401', name: 'Management Accounting', code: 'BCOM-401', credits: 4 },
      { id: 'bcom402', name: 'Auditing', code: 'BCOM-402', credits: 4 },
      { id: 'bcom403', name: 'Financial Management', code: 'BCOM-403', credits: 4 },
      { id: 'bcom404', name: 'E-Commerce', code: 'BCOM-404', credits: 4 },
      { id: 'bcom405', name: 'Entrepreneurship', code: 'BCOM-405', credits: 4 },
    ],
    '5': [
      { id: 'bcom501', name: 'Advanced Accounting', code: 'BCOM-501', credits: 4 },
      { id: 'bcom502', name: 'Corporate Law', code: 'BCOM-502', credits: 4 },
      { id: 'bcom503', name: 'International Business', code: 'BCOM-503', credits: 4 },
      { id: 'bcom504', name: 'Human Resource Management', code: 'BCOM-504', credits: 4 },
      { id: 'bcom505', name: 'Research Methodology', code: 'BCOM-505', credits: 4 },
    ],
    '6': [
      { id: 'bcom601', name: 'Strategic Management', code: 'BCOM-601', credits: 4 },
      { id: 'bcom602', name: 'Goods and Services Tax', code: 'BCOM-602', credits: 4 },
      { id: 'bcom603', name: 'Financial Services', code: 'BCOM-603', credits: 4 },
      { id: 'bcom604', name: 'Business Ethics', code: 'BCOM-604', credits: 4 },
      { id: 'bcom605', name: 'Project Work', code: 'BCOM-605', credits: 6 },
    ],
  },
  bba: {
    '1': [
      { id: 'bba101', name: 'Principles of Management', code: 'BBA-101', credits: 4 },
      { id: 'bba102', name: 'Business Communication', code: 'BBA-102', credits: 4 },
      { id: 'bba103', name: 'Business Economics', code: 'BBA-103', credits: 4 },
      { id: 'bba104', name: 'Financial Accounting', code: 'BBA-104', credits: 4 },
      { id: 'bba105', name: 'Quantitative Techniques', code: 'BBA-105', credits: 4 },
    ],
    '2': [
      { id: 'bba201', name: 'Organizational Behavior', code: 'BBA-201', credits: 4 },
      { id: 'bba202', name: 'Business Mathematics', code: 'BBA-202', credits: 4 },
      { id: 'bba203', name: 'Business Law', code: 'BBA-203', credits: 4 },
      { id: 'bba204', name: 'Marketing Management', code: 'BBA-204', credits: 4 },
      { id: 'bba205', name: 'Computer Applications', code: 'BBA-205', credits: 4 },
    ],
    '3': [
      { id: 'bba301', name: 'Human Resource Management', code: 'BBA-301', credits: 4 },
      { id: 'bba302', name: 'Financial Management', code: 'BBA-302', credits: 4 },
      { id: 'bba303', name: 'Production Management', code: 'BBA-303', credits: 4 },
      { id: 'bba304', name: 'Business Statistics', code: 'BBA-304', credits: 4 },
      { id: 'bba305', name: 'Entrepreneurship', code: 'BBA-305', credits: 4 },
    ],
    '4': [
      { id: 'bba401', name: 'Operations Management', code: 'BBA-401', credits: 4 },
      { id: 'bba402', name: 'International Business', code: 'BBA-402', credits: 4 },
      { id: 'bba403', name: 'Consumer Behavior', code: 'BBA-403', credits: 4 },
      { id: 'bba404', name: 'Management Information Systems', code: 'BBA-404', credits: 4 },
      { id: 'bba405', name: 'Business Ethics', code: 'BBA-405', credits: 4 },
    ],
    '5': [
      { id: 'bba501', name: 'Strategic Management', code: 'BBA-501', credits: 4 },
      { id: 'bba502', name: 'Project Management', code: 'BBA-502', credits: 4 },
      { id: 'bba503', name: 'Supply Chain Management', code: 'BBA-503', credits: 4 },
      { id: 'bba504', name: 'E-Commerce', code: 'BBA-504', credits: 4 },
      { id: 'bba505', name: 'Research Methodology', code: 'BBA-505', credits: 4 },
    ],
    '6': [
      { id: 'bba601', name: 'Leadership & Change Management', code: 'BBA-601', credits: 4 },
      { id: 'bba602', name: 'Digital Marketing', code: 'BBA-602', credits: 4 },
      { id: 'bba603', name: 'Business Analytics', code: 'BBA-603', credits: 4 },
      { id: 'bba604', name: 'Corporate Governance', code: 'BBA-604', credits: 4 },
      { id: 'bba605', name: 'Project Work', code: 'BBA-605', credits: 6 },
    ],
  },
  ba: {
    '1': [
      { id: 'ba101', name: 'English Literature', code: 'BA-ENG-101', credits: 4 },
      { id: 'ba102', name: 'History of India', code: 'BA-HIS-102', credits: 4 },
      { id: 'ba103', name: 'Political Science', code: 'BA-POL-103', credits: 4 },
      { id: 'ba104', name: 'Economics', code: 'BA-ECO-104', credits: 4 },
      { id: 'ba105', name: 'Sociology', code: 'BA-SOC-105', credits: 4 },
    ],
    '2': [
      { id: 'ba201', name: 'English Poetry', code: 'BA-ENG-201', credits: 4 },
      { id: 'ba202', name: 'World History', code: 'BA-HIS-202', credits: 4 },
      { id: 'ba203', name: 'International Relations', code: 'BA-POL-203', credits: 4 },
      { id: 'ba204', name: 'Microeconomics', code: 'BA-ECO-204', credits: 4 },
      { id: 'ba205', name: 'Social Anthropology', code: 'BA-SOC-205', credits: 4 },
    ],
    '3': [
      { id: 'ba301', name: 'English Drama', code: 'BA-ENG-301', credits: 4 },
      { id: 'ba302', name: 'Modern Indian History', code: 'BA-HIS-302', credits: 4 },
      { id: 'ba303', name: 'Political Theory', code: 'BA-POL-303', credits: 4 },
      { id: 'ba304', name: 'Macroeconomics', code: 'BA-ECO-304', credits: 4 },
      { id: 'ba305', name: 'Social Psychology', code: 'BA-SOC-305', credits: 4 },
    ],
    '4': [
      { id: 'ba401', name: 'English Prose', code: 'BA-ENG-401', credits: 4 },
      { id: 'ba402', name: 'Ancient History', code: 'BA-HIS-402', credits: 4 },
      { id: 'ba403', name: 'Public Administration', code: 'BA-POL-403', credits: 4 },
      { id: 'ba404', name: 'Development Economics', code: 'BA-ECO-404', credits: 4 },
      { id: 'ba405', name: 'Cultural Studies', code: 'BA-SOC-405', credits: 4 },
    ],
    '5': [
      { id: 'ba501', name: 'American Literature', code: 'BA-ENG-501', credits: 4 },
      { id: 'ba502', name: 'Medieval History', code: 'BA-HIS-502', credits: 4 },
      { id: 'ba503', name: 'Comparative Politics', code: 'BA-POL-503', credits: 4 },
      { id: 'ba504', name: 'International Economics', code: 'BA-ECO-504', credits: 4 },
      { id: 'ba505', name: 'Gender Studies', code: 'BA-SOC-505', credits: 4 },
    ],
    '6': [
      { id: 'ba601', name: 'Postcolonial Literature', code: 'BA-ENG-601', credits: 4 },
      { id: 'ba602', name: 'Contemporary World', code: 'BA-HIS-602', credits: 4 },
      { id: 'ba603', name: 'Human Rights', code: 'BA-POL-603', credits: 4 },
      { id: 'ba604', name: 'Environmental Economics', code: 'BA-ECO-604', credits: 4 },
      { id: 'ba605', name: 'Research Project', code: 'BA-PRJ-605', credits: 6 },
    ],
  },
};

// Demo content data
const demoNotes = {
  chapter1: {
    title: "Chapter 1: Introduction and Fundamentals",
    content: `
# Introduction and Basic Concepts

## 1.1 Overview
This chapter introduces the fundamental concepts and principles that form the foundation of this subject. Understanding these basics is crucial for mastering advanced topics.

## 1.2 Key Definitions
- **Term 1**: Definition and explanation
- **Term 2**: Definition and explanation  
- **Term 3**: Definition and explanation

## 1.3 Historical Background
The development of this field dates back to several decades ago, with significant contributions from various researchers and practitioners.

## 1.4 Importance and Applications
- Application 1: Real-world usage
- Application 2: Industry relevance
- Application 3: Future prospects

## 1.5 Summary
This chapter provides the essential groundwork for understanding more complex concepts discussed in subsequent chapters.
    `,
    pdfUrl: "#download-chapter1"
  },
  chapter2: {
    title: "Chapter 2: Core Concepts and Theories",
    content: `
# Core Concepts and Theoretical Framework

## 2.1 Main Theories
### Theory A
- Principle 1: Detailed explanation
- Principle 2: Detailed explanation
- Examples and applications

### Theory B
- Principle 1: Detailed explanation
- Principle 2: Detailed explanation
- Examples and applications

## 2.2 Mathematical Foundations
- Formula 1: Explanation and usage
- Formula 2: Explanation and usage
- Problem-solving approaches

## 2.3 Practical Examples
- Example 1: Step-by-step solution
- Example 2: Step-by-step solution
- Common pitfalls and how to avoid them

## 2.4 Exercises
1. Problem 1 with solution approach
2. Problem 2 with solution approach
3. Problem 3 with solution approach
    `,
    pdfUrl: "#download-chapter2"
  },
  chapter3: {
    title: "Chapter 3: Advanced Topics and Applications",
    content: `
# Advanced Topics and Real-World Applications

## 3.1 Advanced Concepts
- Concept 1: In-depth analysis
- Concept 2: In-depth analysis
- Concept 3: In-depth analysis

## 3.2 Case Studies
### Case Study 1: Industry Application
- Background and context
- Problem statement
- Solution approach
- Results and outcomes

### Case Study 2: Research Application
- Research question
- Methodology
- Findings
- Implications

## 3.3 Current Trends
- Trend 1: Latest developments
- Trend 2: Emerging technologies
- Trend 3: Future directions

## 3.4 Best Practices
- Practice 1: Industry standards
- Practice 2: Quality assurance
- Practice 3: Continuous improvement
    `,
    pdfUrl: "#download-chapter3"
  }
};

const demoQuestionPapers = {
  midTerm: {
    title: "Mid-Term Examination",
    questions: [
      {
        question: "Question 1: Explain the fundamental concepts discussed in Chapter 1.",
        marks: 10,
        type: "Short Answer"
      },
      {
        question: "Question 2: Describe the main theories and their applications.",
        marks: 15,
        type: "Long Answer"
      },
      {
        question: "Question 3: Solve the following problem using the learned concepts.",
        marks: 20,
        type: "Problem Solving"
      },
      {
        question: "Question 4: Compare and contrast Theory A and Theory B.",
        marks: 10,
        type: "Comparative"
      },
      {
        question: "Question 5: Provide a real-world example of the concepts learned.",
        marks: 15,
        type: "Application"
      }
    ],
    duration: "2 Hours",
    totalMarks: 70,
    pdfUrl: "#download-midterm"
  },
  final: {
    title: "Final Examination",
    questions: [
      {
        question: "Question 1: Comprehensive analysis of all topics covered in the syllabus.",
        marks: 20,
        type: "Essay"
      },
      {
        question: "Question 2: Apply theoretical concepts to solve complex problems.",
        marks: 25,
        type: "Application"
      },
      {
        question: "Question 3: Critical evaluation of current trends and developments.",
        marks: 15,
        type: "Critical Analysis"
      },
      {
        question: "Question 4: Design a solution for a given case study.",
        marks: 20,
        type: "Design Problem"
      },
      {
        question: "Question 5: Research-based question on advanced topics.",
        marks: 20,
        type: "Research"
      }
    ],
    duration: "3 Hours",
    totalMarks: 100,
    pdfUrl: "#download-final"
  },
  model: {
    title: "Model Question Paper with Solutions",
    questions: [
      {
        question: "Model Q1: Sample question with detailed solution approach.",
        marks: 10,
        type: "Sample",
        solution: "Detailed solution explaining step-by-step approach..."
      },
      {
        question: "Model Q2: Another sample question with solution.",
        marks: 15,
        type: "Sample",
        solution: "Comprehensive solution with explanations..."
      }
    ],
    duration: "2.5 Hours",
    totalMarks: 85,
    pdfUrl: "#download-model"
  }
};

const demoSyllabus = {
  courseOutline: [
    "Unit 1: Introduction and Fundamentals (2 weeks)",
    "Unit 2: Core Concepts and Theories (3 weeks)",
    "Unit 3: Advanced Topics (2 weeks)",
    "Unit 4: Practical Applications (2 weeks)",
    "Unit 5: Case Studies and Projects (1 week)",
    "Unit 6: Review and Assessment (1 week)"
  ],
  learningOutcomes: [
    "Understand fundamental concepts and principles",
    "Apply theoretical knowledge to practical problems",
    "Analyze and evaluate different approaches and methods",
    "Design solutions for real-world scenarios",
    "Communicate ideas effectively in written and oral form"
  ],
  textbooks: [
    {
      title: "Textbook 1: Core Concepts",
      author: "Author Name",
      edition: "Latest Edition",
      chapters: "Chapters 1-10"
    },
    {
      title: "Reference Book 1: Advanced Topics",
      author: "Author Name",
      edition: "Latest Edition",
      chapters: "Chapters 1-8"
    }
  ],
  evaluation: {
    internalAssessment: {
      percentage: 40,
      components: [
        "Class Tests: 15%",
        "Assignments: 10%",
        "Project Work: 15%"
      ]
    },
    finalExamination: {
      percentage: 60,
      components: [
        "Theory Examination: 50%",
        "Practical Examination: 10%"
      ]
    }
  }
};

// Dynamic back button styling based on section
const getBackButtonStyle = (courseName: string) => {
  const buttonStyles: { [key: string]: string } = {
    bca: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
    bsc: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
    bcom: "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
    bba: "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700",
    ba: "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700"
  };
  return buttonStyles[courseName] || "bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700";
};

// Subject page component
function SubjectPage({ courseName, color }: { 
  courseName: string; 
  color: string; 
}) {
  const { semester, subjectId } = useParams<{ semester: string; subjectId: string }>();
  const auth = useContext(AuthContext);
  const subject = semester && subjectId ? courseSubjects[courseName]?.[semester]?.find(s => s.id === subjectId) : null;
  const [showUploadSection, setShowUploadSection] = useState(false);

  const handleFileUpload = (files: File[], type: 'notes' | 'question-papers', description: string) => {
    if (!auth || !subject) return;
    
    const newUploadedFiles: UploadedFile[] = files.map(file => ({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: type,
      subjectId: subject?.id || '',
      subjectName: subject?.name || '',
      courseName: courseName,
      semester: semester || '',
      size: file.size,
      uploadDate: new Date().toISOString(),
      description: description,
      fileUrl: URL.createObjectURL(file) // Create temporary URL for viewing
    }));
    
    // In a real app, this would call an API to save files
    auth.setUploadedFiles([...auth.uploadedFiles, ...newUploadedFiles]);
  };

  // Get uploaded files for current subject (in real app, this would come from API/database)
  const getSubjectFiles = (type: 'notes' | 'question-papers') => {
    if (!auth || !subject) return [];
    return auth.uploadedFiles.filter(file => 
      file.subjectId === subjectId && file.type === type
    );
  };
  
  if (!subject) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Subject Not Found</h1>
          <p className="text-gray-600 mb-4">The subject you're looking for doesn't exist.</p>
          <Link to={`/${courseName}`} className="text-blue-600 hover:text-blue-800">
            Back to {courseName.toUpperCase()}
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`${color} text-white p-8`}>
        <div className="max-w-7xl mx-auto">
          <Link to={`/${courseName}/${semester}`} className={`inline-flex items-center px-6 py-3 ${getBackButtonStyle(courseName)} text-white rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl mb-4`}>
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7 7m-7-7l-7 7" />
            </svg>
            <span className="font-semibold">← Back to {semester}{semester === '1' ? 'st' : semester === '2' ? 'nd' : semester === '3' ? 'rd' : 'th'} Semester</span>
          </Link>
          <h1 className="text-4xl font-bold">{subject.name}</h1>
          <p className="text-xl mt-2">{subject.code} - {subject.credits} credits</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">Study Notes</h2>
            
            {/* Demo Notes */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Default Study Materials</h3>
              <div className="space-y-4">
                {Object.values(demoNotes).map((note, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-semibold">{note.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">Comprehensive study material with examples</p>
                    <div className="mt-2 space-y-2">
                      <button 
                        onClick={() => alert(`Downloading ${note.title}...`)}
                        className="text-blue-600 hover:text-blue-800 text-sm bg-blue-50 px-3 py-1 rounded hover:bg-blue-100 transition-colors"
                      >
                        Download PDF
                      </button>
                      <button 
                        onClick={() => alert(`Opening ${note.title}...`)}
                        className="text-blue-600 hover:text-blue-800 text-sm ml-2 bg-blue-50 px-3 py-1 rounded hover:bg-blue-100 transition-colors"
                      >
                        View Online
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Uploaded Notes */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Uploaded Notes</h3>
              {getSubjectFiles('notes').length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No notes uploaded yet for this subject.</p>
                  <p className="text-sm text-gray-400 mt-2">Be the first to contribute by uploading your study materials!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {getSubjectFiles('notes').map((file) => (
                    <div key={file.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{file.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{file.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</span>
                            <span>Uploaded: {new Date(file.uploadDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button
                            onClick={() => window.open(file.fileUrl, '_blank')}
                            className="text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-2 rounded hover:bg-blue-100 transition-colors text-sm"
                            title="View file"
                          >
                            View
                          </button>
                          <a
                            href={file.fileUrl}
                            download={file.name}
                            className="text-green-600 hover:text-green-800 bg-green-50 px-3 py-2 rounded hover:bg-green-100 transition-colors text-sm inline-block"
                            title="Download file"
                          >
                            Download
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-purple-600">Question Papers</h2>
            
            {/* Demo Question Papers */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Default Question Papers</h3>
              <div className="space-y-4">
                {Object.values(demoQuestionPapers).map((paper, index) => (
                  <div key={index} className="border-l-4 border-purple-500 pl-4">
                    <h3 className="font-semibold">{paper.title}</h3>
                    <p className="text-gray-600 text-sm mb-1">
                      Duration: {paper.duration} | Total Marks: {paper.totalMarks}
                    </p>
                    <p className="text-gray-600 text-sm mb-2">
                      {paper.questions.length} questions with different types
                    </p>
                    <div className="mt-2 space-y-2">
                      <button 
                        onClick={() => alert(`Downloading ${paper.title}...`)}
                        className="text-purple-600 hover:text-purple-800 text-sm bg-purple-50 px-3 py-1 rounded hover:bg-purple-100 transition-colors"
                      >
                        Download PDF
                      </button>
                      <button 
                        onClick={() => alert(`Viewing ${paper.title}...`)}
                        className="text-purple-600 hover:text-purple-800 text-sm ml-2 bg-purple-50 px-3 py-1 rounded hover:bg-purple-100 transition-colors"
                      >
                        View Questions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Uploaded Question Papers */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Uploaded Question Papers</h3>
              {getSubjectFiles('question-papers').length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-500">No question papers uploaded yet for this subject.</p>
                  <p className="text-sm text-gray-400 mt-2">Share your previous exam papers to help fellow students!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {getSubjectFiles('question-papers').map((file) => (
                    <div key={file.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{file.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{file.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</span>
                            <span>Uploaded: {new Date(file.uploadDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button
                            onClick={() => window.open(file.fileUrl, '_blank')}
                            className="text-purple-600 hover:text-purple-800 bg-purple-50 px-3 py-2 rounded hover:bg-purple-100 transition-colors text-sm"
                            title="View file"
                          >
                            View
                          </button>
                          <a
                            href={file.fileUrl}
                            download={file.name}
                            className="text-green-600 hover:text-green-800 bg-green-50 px-3 py-2 rounded hover:bg-green-100 transition-colors text-sm inline-block"
                            title="Download file"
                          >
                            Download
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-green-600">Syllabus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Course Outline</h3>
              <ul className="list-disc pl-6 space-y-2">
                {demoSyllabus.courseOutline.map((item, index) => (
                  <li key={index} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Learning Outcomes</h3>
              <ul className="list-disc pl-6 space-y-2">
                {demoSyllabus.learningOutcomes.map((outcome, index) => (
                  <li key={index} className="text-gray-700">{outcome}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Textbooks & References</h3>
              <div className="space-y-2">
                {demoSyllabus.textbooks.map((book, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded">
                    <h4 className="font-semibold text-gray-800">{book.title}</h4>
                    <p className="text-sm text-gray-600">Author: {book.author}</p>
                    <p className="text-sm text-gray-600">Edition: {book.edition}</p>
                    <p className="text-sm text-gray-600">Chapters: {book.chapters}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Evaluation Criteria</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded">
                  <h4 className="font-semibold text-blue-800">Internal Assessment ({demoSyllabus.evaluation.internalAssessment.percentage}%)</h4>
                  <ul className="text-sm text-blue-700 mt-2 space-y-1">
                    {demoSyllabus.evaluation.internalAssessment.components.map((component, index) => (
                      <li key={index}>{component}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 bg-green-50 rounded">
                  <h4 className="font-semibold text-green-800">Final Examination ({demoSyllabus.evaluation.finalExamination.percentage}%)</h4>
                  <ul className="text-sm text-green-700 mt-2 space-y-1">
                    {demoSyllabus.evaluation.finalExamination.components.map((component, index) => (
                      <li key={index}>{component}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-4">
            <button 
              onClick={() => alert('Downloading complete syllabus PDF...')}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
            >
              Download Complete Syllabus
            </button>
            <button 
              onClick={() => alert('Opening syllabus calendar...')}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
            >
              View Academic Calendar
            </button>
          </div>
        </div>
        
                <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📤 Student Contributions</h2>
          <p className="text-gray-600 mb-6">Help your fellow students by sharing your study materials. All contributions are reviewed before publishing.</p>
          
          {/* Upload Toggle Button */}
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setShowUploadSection(!showUploadSection)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
            >
              {showUploadSection ? 'Hide Upload Section' : 'Upload Study Materials'}
            </button>
          </div>

          {/* Upload Section */}
          {showUploadSection && (
            <div className="space-y-6">
              <UploadComponent 
                onUpload={handleFileUpload} 
                type="notes" 
              />
              <UploadComponent 
                onUpload={handleFileUpload} 
                type="question-papers" 
              />
            </div>
          )}
        </div>

        </div>
    </div>
  );
}

// Semester page component
function SemesterPage({ courseName, color }: { courseName: string; color: string }) {
  const { semester } = useParams<{ semester: string }>();
  const subjects = semester ? courseSubjects[courseName]?.[semester] || [] : [];
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`${color} text-white p-8`}>
        <div className="max-w-7xl mx-auto">
          <Link to={`/${courseName}`} className="text-white hover:text-gray-200 mb-4 inline-block">
            &larr; Back to {courseName.toUpperCase()}
          </Link>
          <h1 className="text-4xl font-bold">{semester}{semester === '1' ? 'st' : semester === '2' ? 'nd' : semester === '3' ? 'rd' : 'th'} Semester</h1>
          <p className="text-xl mt-2">{courseName.toUpperCase()} - {subjects.length} subjects</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Available Subjects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject: { id: string; name: string; code: string; credits: number }) => (
            <Link 
              key={subject.id} 
              to={`/${courseName}/${semester}/${subject.id}`}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
              <p className="text-gray-600 mb-2">{subject.code}</p>
              <p className="text-sm text-gray-500">{subject.credits} credits</p>
              <p className="text-sm text-blue-600 mt-3">Click to view resources &rarr;</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Course page component
function CoursePage({ courseName, color }: { courseName: string; color: string }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`${color} text-white p-8`}>
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="text-white hover:text-gray-200 mb-4 inline-block">
            &larr; Back to Home
          </Link>
          <h1 className="text-4xl font-bold">{courseName.toUpperCase()} - {getCourseFullName(courseName)}</h1>
          <p className="text-xl mt-2">Complete study resources for all semesters</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Available Semesters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((semester) => (
            <Link 
              key={semester} 
              to={`/${courseName}/${semester}`}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-2">{semester}{semester === 1 ? 'st' : semester === 2 ? 'nd' : semester === 3 ? 'rd' : 'th'} Semester</h3>
              <p className="text-gray-600 mb-4">Complete study materials and resources</p>
              <p className="text-sm text-blue-600">View subjects &rarr;</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function getCourseFullName(courseName: string): string {
  const names: { [key: string]: string } = {
    bca: 'Bachelor of Computer Applications',
    bsc: 'Bachelor of Science',
    bcom: 'Bachelor of Commerce',
    bba: 'Bachelor of Business Administration',
    ba: 'Bachelor of Arts',
  };
  return names[courseName] || courseName;
}

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Academic Circle</h1>
            <p className="text-xl mt-2">Your Complete Resource Hub for BCA, BSc, BCom, BBA & BA Courses</p>
          </div>
          <Link 
            to="/login" 
            className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            Login
          </Link>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/bca" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block">
            <div className="h-full">
              <h3 className="text-xl font-bold text-blue-600">BCA</h3>
              <p className="text-gray-600">Bachelor of Computer Applications</p>
            </div>
          </Link>
          <Link to="/bsc" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block">
            <div className="h-full">
              <h3 className="text-xl font-bold text-green-600">BSc</h3>
              <p className="text-gray-600">Bachelor of Science</p>
            </div>
          </Link>
          <Link to="/bcom" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block">
            <div className="h-full">
              <h3 className="text-xl font-bold text-purple-600">BCom</h3>
              <p className="text-gray-600">Bachelor of Commerce</p>
            </div>
          </Link>
          <Link to="/bba" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block">
            <div className="h-full">
              <h3 className="text-xl font-bold text-orange-600">BBA</h3>
              <p className="text-gray-600">Bachelor of Business Administration</p>
            </div>
          </Link>
          <Link to="/ba" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer block">
            <div className="h-full">
              <h3 className="text-xl font-bold text-pink-600">BA</h3>
              <p className="text-gray-600">Bachelor of Arts</p>
            </div>
          </Link>
        </div>

        {/* Events Section */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Campus Events & Activities</h2>
            <Link 
              to="/events" 
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center"
            >
              View All Events
            </Link>
          </div>
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-6 border border-purple-200">
            <div className="flex items-center space-x-4">
              <div className="bg-purple-600 text-white p-3 rounded-full">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Stay Updated with Campus Events</h3>
                <p className="text-gray-600">Discover workshops, cultural events, sports activities, and academic symposiums. Register and participate in various campus activities.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-900 text-white p-8 mt-8">
        <p className="text-center">© 2024 Academic Circle. All rights reserved.</p>
      </div>
    </div>
  );
}

// Auth Provider Component
const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const login = (email: string, password: string) => {
    // Simulate login validation
    if (email && password) {
      setIsAuthenticated(true);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, uploadedFiles, setUploadedFiles }}>
      {children}
    </AuthContext.Provider>
  );
};

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useContext(AuthContext);
  if (!auth || !auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/events" element={
            <ProtectedRoute>
              <EventsPage />
            </ProtectedRoute>
          } />
          <Route path="/" element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } />
          
          {/* Protected Course Routes */}
          <Route path="/bca" element={
            <ProtectedRoute>
              <CoursePage courseName="bca" color="bg-blue-600" />
            </ProtectedRoute>
          } />
          <Route path="/bsc" element={
            <ProtectedRoute>
              <CoursePage courseName="bsc" color="bg-green-600" />
            </ProtectedRoute>
          } />
          <Route path="/bcom" element={
            <ProtectedRoute>
              <CoursePage courseName="bcom" color="bg-purple-600" />
            </ProtectedRoute>
          } />
          <Route path="/bba" element={
            <ProtectedRoute>
              <CoursePage courseName="bba" color="bg-orange-600" />
            </ProtectedRoute>
          } />
          <Route path="/ba" element={
            <ProtectedRoute>
              <CoursePage courseName="ba" color="bg-pink-600" />
            </ProtectedRoute>
          } />
          
          {/* Protected Semester Routes */}
          <Route path="/bca/:semester" element={
            <ProtectedRoute>
              <SemesterPage courseName="bca" color="bg-blue-600" />
            </ProtectedRoute>
          } />
          <Route path="/bsc/:semester" element={
            <ProtectedRoute>
              <SemesterPage courseName="bsc" color="bg-green-600" />
            </ProtectedRoute>
          } />
          <Route path="/bcom/:semester" element={
            <ProtectedRoute>
              <SemesterPage courseName="bcom" color="bg-purple-600" />
            </ProtectedRoute>
          } />
          <Route path="/bba/:semester" element={
            <ProtectedRoute>
              <SemesterPage courseName="bba" color="bg-orange-600" />
            </ProtectedRoute>
          } />
          <Route path="/ba/:semester" element={
            <ProtectedRoute>
              <SemesterPage courseName="ba" color="bg-pink-600" />
            </ProtectedRoute>
          } />
          
          {/* Protected Subject Routes */}
          <Route path="/bca/:semester/:subjectId" element={
            <ProtectedRoute>
              <SubjectPage courseName="bca" color="bg-blue-600" />
            </ProtectedRoute>
          } />
          <Route path="/bsc/:semester/:subjectId" element={
            <ProtectedRoute>
              <SubjectPage courseName="bsc" color="bg-green-600" />
            </ProtectedRoute>
          } />
          <Route path="/bcom/:semester/:subjectId" element={
            <ProtectedRoute>
              <SubjectPage courseName="bcom" color="bg-purple-600" />
            </ProtectedRoute>
          } />
          <Route path="/bba/:semester/:subjectId" element={
            <ProtectedRoute>
              <SubjectPage courseName="bba" color="bg-orange-600" />
            </ProtectedRoute>
          } />
          <Route path="/ba/:semester/:subjectId" element={
            <ProtectedRoute>
              <SubjectPage courseName="ba" color="bg-pink-600" />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;