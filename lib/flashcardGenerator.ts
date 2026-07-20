export interface Flashcard {
  question: string;
  answer: string;
}

export function parseFlashcards(text: string): Flashcard[] {
  const cards: Flashcard[] = [];

  const sections = text.split("Question:");

  for (const section of sections) {
    if (!section.trim()) continue;

    const parts = section.split("Answer:");

    if (parts.length < 2) continue;

    cards.push({
      question: parts[0].trim(),
      answer: parts[1].trim(),
    });
  }

  return cards;
}

export function flashcardPrompt(content: string) {
  return `
Generate 20 study flashcards.

Rules:
- Use this exact format.

Question:
...

Answer:
...

Content:

${content}
`;
}