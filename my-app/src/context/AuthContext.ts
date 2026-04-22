import { createContext } from 'react';

export interface UploadedFile {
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
  fileUrl: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  uploadedFiles: UploadedFile[];
  setUploadedFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
