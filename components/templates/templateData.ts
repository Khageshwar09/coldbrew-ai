export type Template = {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  category: string;
};

export const templates: Template[] = [
  {
    id: 1,
    title: "Cold Outreach",
    description:
      "Introduce yourself to a potential client or prospect.",
    icon: "📧",
    color: "bg-blue-500",
    category: "Sales",
  },
  {
    id: 2,
    title: "Follow-up",
    description:
      "Follow up after no response from your previous email.",
    icon: "🔁",
    color: "bg-purple-500",
    category: "Sales",
  },
  {
    id: 3,
    title: "Networking",
    description:
      "Connect with professionals and grow your network.",
    icon: "🤝",
    color: "bg-green-500",
    category: "Career",
  },
  {
    id: 4,
    title: "Job Application",
    description:
      "Reach out to recruiters or hiring managers.",
    icon: "💼",
    color: "bg-orange-500",
    category: "Career",
  },
  {
    id: 5,
    title: "Meeting Request",
    description:
      "Request a meeting with a client or colleague.",
    icon: "📅",
    color: "bg-pink-500",
    category: "Business",
  },
  {
    id: 6,
    title: "Thank You",
    description:
      "Send a professional thank-you email.",
    icon: "🙏",
    color: "bg-yellow-500",
    category: "Business",
  },
  {
    id: 7,
    title: "Product Pitch",
    description:
      "Introduce and promote your product or service.",
    icon: "🚀",
    color: "bg-red-500",
    category: "Marketing",
  },
  {
    id: 8,
    title: "Sales Proposal",
    description:
      "Present a professional sales proposal.",
    icon: "🎯",
    color: "bg-cyan-500",
    category: "Sales",
  },
];