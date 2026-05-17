const fs = require('fs');
const Tesseract = require('tesseract.js');
const pdfParse = require('pdf-parse');

const extractText = async (filePath, mimeType) => {
  const fileBuffer = fs.readFileSync(filePath);
  if (mimeType === 'application/pdf') {
    const parsed = await pdfParse(fileBuffer);
    return { text: parsed.text || '', meta: { engine: 'pdf-parse' } };
  }

  const result = await Tesseract.recognize(fileBuffer, 'eng');
  return { text: result.data.text || '', meta: { engine: 'tesseract' } };
};

module.exports = { extractText };
