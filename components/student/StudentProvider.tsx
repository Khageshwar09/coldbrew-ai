"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";

export type StudentTool =
  | "explain"
  | "notes"
  | "summary"
  | "qa"
  | "quiz"
  | "flashcards"
  | "revision";

interface StudentContextType {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;

  pdfText: string;
  setPdfText: (text: string) => void;

  selectedTool: StudentTool;
  setSelectedTool: (tool: StudentTool) => void;

  topic: string;
  setTopic: (topic: string) => void;

  output: string;
  setOutput: (output: string) => void;

  loading: boolean;
  setLoading: (loading: boolean) => void;

  clearWorkspace: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(
  undefined
);

export function StudentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfText, setPdfText] = useState("");

  const [selectedTool, setSelectedTool] =
    useState<StudentTool>("notes");

  const [topic, setTopic] = useState("");

  const [output, setOutput] = useState("");

  const [loading, setLoading] = useState(false);

  const clearWorkspace = () => {
    setFiles([]);
    setPdfText("");
    setTopic("");
    setOutput("");
    setSelectedTool("notes");
    setLoading(false);
  };

  const value = useMemo(
    () => ({
      files,
      setFiles,

      pdfText,
      setPdfText,

      selectedTool,
      setSelectedTool,

      topic,
      setTopic,

      output,
      setOutput,

      loading,
      setLoading,

      clearWorkspace,
    }),
    [
      files,
      pdfText,
      selectedTool,
      topic,
      output,
      loading,
    ]
  );

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudent must be used inside StudentProvider."
    );
  }

  return context;
}