"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useGenerate } from "@/context/GenerateContext";
import { auth } from "@/lib/firebase/config";
import { saveEmail } from "@/lib/firebase/saveEmail";

export default function GeneratorForm() {
  const { setEmail, loading, setLoading } = useGenerate();

  const searchParams = useSearchParams();

  const selectedTemplate =
    searchParams.get("template") || "Cold Outreach";

  const [prospectName, setProspectName] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [website, setWebsite] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    switch (selectedTemplate) {
      case "Cold Outreach":
        setPrompt(
          "Write a professional cold outreach email introducing our product and encouraging the recipient to schedule a meeting."
        );
        break;

      case "Follow-up":
        setPrompt(
          "Write a polite follow-up email for a prospect who hasn't replied yet."
        );
        break;

      case "Networking":
        setPrompt(
          "Write a friendly networking email to build a professional connection."
        );
        break;

      case "Job Application":
        setPrompt(
          "Write a professional email applying for a job and highlighting relevant skills."
        );
        break;

      case "Meeting Request":
        setPrompt(
          "Write a professional email requesting a meeting to discuss business opportunities."
        );
        break;

      case "Sales Proposal":
        setPrompt(
          "Write a persuasive sales proposal email showcasing our product or service."
        );
        break;

      default:
        setPrompt("");
    }
  }, [selectedTemplate]);

  async function handleGenerate() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prospectName,
          company,
          jobTitle,
          website,
          linkedin,
          tone: "Professional",
          length: "Medium",
          prompt,
          template: selectedTemplate,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate email.");
      }

      setEmail(data.email);

      const user = auth.currentUser;

      if (user) {
        try {
          await saveEmail(user.uid, {
            prospectName,
            company,
            jobTitle,
            website,
            linkedin,
            prompt,
            template: selectedTemplate,
            generatedEmail: data.email,
            tone: "Professional",
            length: "Medium",
          });

          console.log("✅ Email saved to Firestore");
        } catch (error) {
          console.error("❌ Error saving email:", error);
        }
      } else {
        console.warn("No authenticated user found.");
      }
    } catch (err) {
      console.error(err);
      setEmail("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">
      <h1 className="mb-2 text-3xl font-bold">
        AI Email Generator
      </h1>

      <div className="mb-6 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        Selected Template: {selectedTemplate}
      </div>

      <input
        className="mb-4 w-full rounded border p-3"
        placeholder="Prospect Name"
        value={prospectName}
        onChange={(e) => setProspectName(e.target.value)}
      />

      <input
        className="mb-4 w-full rounded border p-3"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        className="mb-4 w-full rounded border p-3"
        placeholder="Job Title"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
      />

      <input
        className="mb-4 w-full rounded border p-3"
        placeholder="Website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <input
        className="mb-4 w-full rounded border p-3"
        placeholder="LinkedIn URL"
        value={linkedin}
        onChange={(e) => setLinkedin(e.target.value)}
      />

      <textarea
        className="mb-6 w-full rounded border p-3"
        rows={5}
        placeholder="Describe your product or service..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className="w-full rounded-lg bg-red-600 p-4 text-lg font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Email"}
      </button>
    </div>
  );
}