# AI Workflow

## AI Tools Used
- OCR: Tesseract.js for images, pdf-parse for PDF text extraction
- LLM: OpenAI-compatible API for structured field extraction

## OCR Workflow
1. Uploaded file is stored on the backend.
2. OCR service selects engine based on file type:
   - Images: Tesseract.js
   - PDFs: pdf-parse
3. Extracted text is passed to the AI extraction service.

## Prompt Engineering Approach
- Short, constrained prompt that enumerates required fields
- Output strictly JSON-only with field-level confidence values
- Temperature kept low (0.1) for deterministic outputs

## AI Extraction Workflow
1. OCR text is converted into a single prompt.
2. LLM returns JSON for all fields.
3. Output is normalized and validated.
4. Confidence scores are propagated to the review UI.

## Validation Workflow
- Validation service checks required fields and business rules.
- Issues are labeled as warnings or errors.
- Issues are persisted for audit and review.

## Debugging Workflow
- OCR metadata and LLM outputs are logged in document records.
- If LLM fails, the heuristic extractor runs automatically.
- Review UI highlights low-confidence fields and validation errors.

## Manual Interventions
- Reviewers edit extracted values in the review screen.
- Final records are stored and marked reviewed.

## AI-Assisted Engineering Notes
- AI extraction is optional and can be toggled by setting OPENAI_API_KEY.
- Heuristic extraction provides a baseline when no AI key is provided.
