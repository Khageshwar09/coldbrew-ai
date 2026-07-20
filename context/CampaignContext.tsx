"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type CampaignData = {
  subjectLines: string[];
  coldEmail: string;
  followUps: string[];
  linkedin: string;
  sms: string;
  ctaSuggestions: string[];
  campaignScore: number;
};

type CampaignContextType = {
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;

  campaign: CampaignData | null;
  setCampaign: (campaign: CampaignData | null) => void;

  loading: boolean;
  setLoading: (loading: boolean) => void;
};

const CampaignContext = createContext<
  CampaignContextType | undefined
>(undefined);

export function CampaignProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [selectedTemplate, setSelectedTemplate] =
    useState("");

  const [campaign, setCampaign] =
    useState<CampaignData | null>(null);

  const [loading, setLoading] =
    useState(false);

  return (
    <CampaignContext.Provider
      value={{
        selectedTemplate,
        setSelectedTemplate,

        campaign,
        setCampaign,

        loading,
        setLoading,
      }}
    >
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaign() {
  const context = useContext(CampaignContext);

  if (!context) {
    throw new Error(
      "useCampaign must be used inside CampaignProvider"
    );
  }

  return context;
}