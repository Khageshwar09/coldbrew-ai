import { StudentTool } from "@/components/student/StudentProvider";

export function getStudentPrompt(
  tool: StudentTool,
  topic: string,
  content: string
) {
  const source = content || topic;

  switch (tool) {
    case "explain":
      return `
Explain the following topic in a simple and detailed way.

${source}

Include:
- Definition
- Key Concepts
- Examples
- Important Points
`;

    case "notes":
      return `
Generate detailed study notes.

${source}

Use headings, bullet points and examples.
`;

    case "summary":
      return `
Generate a concise summary.

${source}
`;

    case "qa":
      return `
Generate 20 important questions and answers from:

${source}
`;

    case "quiz":
      return `
Generate 15 multiple-choice questions with answers from:

${source}
`;

    case "flashcards":
      return `
Generate flashcards.

Format:

Question:
Answer:

Content:

${source}
`;

    case "revision":
      return `
Create a one-page revision sheet.

${source}
`;

    default:
      return source;
  }
}