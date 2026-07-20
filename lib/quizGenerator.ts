export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export function quizPrompt(content: string) {
  return `
Generate 15 multiple choice questions.

Format exactly like this:

Question:
...

A. ...

B. ...

C. ...

D. ...

Answer:
A

Content:

${content}
`;
}

export function parseQuiz(text: string): QuizQuestion[] {
  const quizzes: QuizQuestion[] = [];

  const blocks = text.split("Question:");

  for (const block of blocks) {
    if (!block.trim()) continue;

    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length < 6) continue;

    quizzes.push({
      question: lines[0],
      options: [
        lines[1],
        lines[2],
        lines[3],
        lines[4],
      ],
      answer: lines[5].replace("Answer:", "").trim(),
    });
  }

  return quizzes;
}