
import { PDFParse } from "pdf-parse";
import { readFile } from "node:fs/promises";

const pdfParser = async (filePath) => {
  // 1. Read PDF file as a buffer
  const fileBuffer = await readFile(filePath);

  // 2. Initialize PDF parser
  const parser = new PDFParse({
    data: fileBuffer
  });

  try {
    // 3. Extract text from PDF
    const result = await parser.getText();

    const extractedText = result.text.trim();

    // 4. Check whether text was extracted
    if (!extractedText) {
      throw new Error(
        "No extractable text found. This PDF may contain scanned images."
      );
    }

    // 5. Return extracted information
    return {
      extractedText,
      totalPages: result.total
    };

  } finally {
    // Release parser resources
    await parser.destroy();
  }
};

export default pdfParser;
