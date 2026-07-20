import * as pdfjsLib from "pdfjs-dist";
import "pdfjs-dist/build/pdf.worker.min.mjs";

export interface ParsedPDF {
  name: string;
  pages: number;
  text: string;
}

export interface ParseResult {
  documents: ParsedPDF[];
  combinedText: string;
  totalPages: number;
}

export async function parsePDF(file: File): Promise<ParsedPDF> {
  const buffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: buffer,
  }).promise;

  let text = "";

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);

    const content = await page.getTextContent();

    const pageText = content.items
      .map((item: any) => ("str" in item ? item.str : ""))
      .join(" ");

    text += `\n\n----- Page ${pageNumber} -----\n\n`;
    text += pageText;
  }

  return {
    name: file.name,
    pages: pdf.numPages,
    text,
  };
}

export async function parseMultiplePDFs(
  files: File[]
): Promise<ParseResult> {
  const documents: ParsedPDF[] = [];

  let combinedText = "";
  let totalPages = 0;

  for (const file of files) {
    const parsed = await parsePDF(file);

    documents.push(parsed);

    totalPages += parsed.pages;

    combinedText += `

==============================
Document: ${parsed.name}
Pages: ${parsed.pages}
==============================

${parsed.text}

`;
  }

  return {
    documents,
    combinedText,
    totalPages,
  };
}