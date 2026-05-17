const axios = require('axios');

const emptyField = () => ({ value: '', confidence: 0 });

const normalizeFields = (data) => {
  const fields = {
    date: data.date || emptyField(),
    shift: data.shift || emptyField(),
    employeeNumber: data.employeeNumber || emptyField(),
    operationCode: data.operationCode || emptyField(),
    machineNumber: data.machineNumber || emptyField(),
    workOrderNumber: data.workOrderNumber || emptyField(),
    quantityProduced: data.quantityProduced || emptyField(),
    timeTaken: data.timeTaken || emptyField()
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (typeof field.value !== 'string') {
      field.value = field.value === null || field.value === undefined ? '' : String(field.value);
    }
    field.confidence = Number(field.confidence || 0);
  });

  return fields;
};

const heuristicExtract = (ocrText) => {
  const find = (regex) => {
    const match = ocrText.match(regex);
    return match ? match[1].trim() : '';
  };

  const date = find(/date[:\s]*([\d\-/]+)/i);
  const shift = find(/shift[:\s]*([A-C])/i);
  const employeeNumber = find(/employee\s*number[:\s]*([A-Z0-9-]+)/i);
  const operationCode = find(/operation\s*code[:\s]*([A-Z0-9-]+)/i);
  const machineNumber = find(/machine\s*number[:\s]*([A-Z0-9-]+)/i);
  const workOrderNumber = find(/work\s*order\s*number[:\s]*([A-Z0-9-]+)/i);
  const quantityProduced = find(/quantity\s*produced[:\s]*([\d,]+)/i);
  const timeTaken = find(/time\s*taken[:\s]*([\d.]+)/i);

  const toField = (value) => ({ value, confidence: value ? 0.6 : 0.2 });

  return normalizeFields({
    date: toField(date),
    shift: toField(shift),
    employeeNumber: toField(employeeNumber),
    operationCode: toField(operationCode),
    machineNumber: toField(machineNumber),
    workOrderNumber: toField(workOrderNumber),
    quantityProduced: toField(quantityProduced),
    timeTaken: toField(timeTaken)
  });
};

const buildPrompt = (ocrText) => {
  return `You are an information extraction engine. Extract the fields and return JSON only.\n\nFields:\n- date (YYYY-MM-DD)\n- shift (A/B/C)\n- employeeNumber\n- operationCode\n- machineNumber\n- workOrderNumber\n- quantityProduced (number)\n- timeTaken (number)\n\nReturn each field as {"value": "", "confidence": 0-1}.\nOCR Text:\n${ocrText}`;
};

const extractWithLLM = async (ocrText) => {
  const payload = {
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Return only JSON.' },
      { role: 'user', content: buildPrompt(ocrText) }
    ],
    temperature: 0.1
  };

  const response = await axios.post('https://api.openai.com/v1/chat/completions', payload, {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  const content = response.data.choices?.[0]?.message?.content || '{}';
  const parsed = JSON.parse(content);
  return normalizeFields(parsed);
};

const extractFields = async (ocrText) => {
  if (process.env.OPENAI_API_KEY) {
    try {
      return await extractWithLLM(ocrText);
    } catch (error) {
      return heuristicExtract(ocrText);
    }
  }
  return heuristicExtract(ocrText);
};

module.exports = { extractFields };
