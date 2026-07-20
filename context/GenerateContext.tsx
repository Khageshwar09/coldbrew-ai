"use client";

import { createContext, useContext, useState } from "react";

type GenerateContextType = {
  email: string;
  loading: boolean;
  setEmail: (email: string) => void;
  setLoading: (loading: boolean) => void;
};

const GenerateContext = createContext<GenerateContextType | undefined>(
  undefined
);

export function GenerateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <GenerateContext.Provider
      value={{
        email,
        loading,
        setEmail,
        setLoading,
      }}
    >
      {children}
    </GenerateContext.Provider>
  );
}

export function useGenerate() {
  const context = useContext(GenerateContext);

  if (!context) {
    throw new Error(
      "useGenerate must be used inside GenerateProvider"
    );
  }

  return context;
}