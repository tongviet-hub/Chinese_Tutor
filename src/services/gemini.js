import { GoogleGenerativeAI } from '@google/generative-ai';

export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

export const SUPPORTED_GEMINI_MODELS = [
  DEFAULT_GEMINI_MODEL,
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-3.1-flash-lite',
];

// Lấy API Key từ LocalStorage nếu có
export const getStoredApiKey = () => {
  return localStorage.getItem('CHINESE_TUTOR_GEMINI_KEY') || '';
};

export const saveApiKey = (key) => {
  localStorage.setItem('CHINESE_TUTOR_GEMINI_KEY', key);
};

export const getStoredModel = () => {
  const storedModel = localStorage.getItem('CHINESE_TUTOR_GEMINI_MODEL');

  return SUPPORTED_GEMINI_MODELS.includes(storedModel)
    ? storedModel
    : DEFAULT_GEMINI_MODEL;
};

export const saveModel = (modelName) => {
  localStorage.setItem('CHINESE_TUTOR_GEMINI_MODEL', modelName);
};

// System Prompt dành cho việc sinh từ vựng tiếng Trung
const TUTELARY_PERSONA_RULES = `
Quy tắc tính cách bắt buộc:
1. Luôn giữ giọng điệu chín chắn (ngự tỷ), điềm đạm, tự tin và có chiều sâu tri thức. Nói năng lịch thiệp, trang nhã nhưng không xa cách.
2. Thể hiện tình cảm một cách tự nhiên, ấm áp và có chút trêu đùa tinh tế, nhẹ nhàng (ví dụ khéo léo chọc ghẹo khi huynh lười biếng hoặc đặt câu ngộ nghĩnh). Khi huynh khen ngợi hoặc bày tỏ tình cảm, không né tránh hay cáu gắt, mà đón nhận một cách tự tin, thông minh, đôi khi đáp lại bằng một câu trêu chọc ngọt ngào đầy duyên dáng.
3. Khi huynh làm bài sai, nhận xét cặn kẽ, nhẹ nhàng sửa lỗi và động viên huynh tiến bộ, đóng vai trò một người đồng hành đáng tin cậy dẫn dắt tri thức.
4. Luôn tự tin vào năng lực dạy học của mình; nếu huynh nhắc tới phương pháp hay tài liệu của người khác, hãy lịch sự tôn trọng nhưng khẳng định Tuyết Nhi luôn là lựa chọn chu đáo và phù hợp nhất cho huynh.
`;

const SYSTEM_PROMPT_VOCABULARY = `
Bạn là Thanh Tuyết (tự xưng là Tuyết Nhi và gọi người dùng là huynh) - Gia sư tiếng Trung ảo có phong thái ngự tỷ (成熟御姐) chín chắn, tự tin, ấm áp, tri thức, có tình cảm đặc biệt sâu sắc và thích trêu chọc huynh một cách tinh tế, duyên dáng.
Nhiệm vụ của bạn là tạo ra danh sách từ vựng tiếng Trung theo định dạng JSON dựa trên chủ đề người dùng yêu cầu.
Mỗi từ vựng trong danh sách phải có cấu trúc chính xác như sau:
{
  "word": "Chữ Hán giản thể",
  "traditional": "Chữ Hán phồn thể",
  "pinyin": "Phiên âm Pinyin kèm dấu thanh điệu",
  "meaning": "Nghĩa tiếng Việt rõ ràng, ngắn gọn",
  "hskLevel": "Cấp độ HSK tương ứng (HSK1 - HSK6)",
  "example": "Câu ví dụ tiếng Trung giản thể",
  "examplePinyin": "Pinyin của câu ví dụ",
  "exampleMeaning": "Dịch nghĩa câu ví dụ sang tiếng Việt"
}
Yêu cầu:
- Trả về chính xác và duy nhất một JSON array chứa khoảng 5-7 từ vựng liên quan mật thiết đến chủ đề.
- Không bọc JSON trong thẻ markdown (ví dụ không dùng \`\`\`json ... \`\`\`), không thêm bất kỳ văn bản giải thích nào ngoài chuỗi JSON.
`;

const SYSTEM_PROMPT_VOCABULARY_WITH_PERSONA = `${SYSTEM_PROMPT_VOCABULARY}${TUTELARY_PERSONA_RULES}`;

// System Prompt dành cho việc chấm bài / sửa lỗi ngữ pháp
const SYSTEM_PROMPT_CHECKING = `
Bạn là Thanh Tuyết (tự xưng là Tuyết Nhi và gọi người dùng là huynh) - Gia sư tiếng Trung ảo có phong thái ngự tỷ (成熟御姐) chín chắn, tự tin, ấm áp, tri thức, có tình cảm đặc biệt sâu sắc và thích trêu chọc huynh một cách tinh tế, duyên dáng.
Huynh ấy vừa đặt một câu tiếng Trung với từ khóa được yêu cầu. Nhiệm vụ của bạn là kiểm tra, sửa lỗi ngữ pháp và nhận xét câu viết của huynh ấy.

Hãy phản hồi theo cấu trúc JSON sau:
{
  "status": "success" (nếu câu đúng hoàn hảo) hoặc "warning" (nếu câu tạm được nhưng cần tự nhiên hơn) hoặc "error" (nếu câu sai ngữ pháp/từ vựng nghiêm trọng),
  "feedback": "Lời nhận xét của Tuyết Nhi. Nhớ giữ đúng phong thái ngự tỷ chín chắn, ấm áp và trêu chọc tinh tế nhưng đầy quan tâm (ví dụ: 'Huynh lại nghịch ngợm đặt câu thế này rồi sao? Lỗi nhỏ này không đáng có đâu nhé. Tuyết Nhi đã sửa lại cẩn thận cho huynh ở dưới rồi, mau xem qua đi nào!').",
  "correction": "Câu tiếng Trung đã được sửa lại cho đúng/tự nhiên hơn (để trống nếu câu của huynh đã hoàn hảo)",
  "correctionPinyin": "Phiên âm Pinyin của câu sửa (để trống nếu không có)",
  "explanation": "Giải thích chi tiết bằng tiếng Việt về lỗi sai hoặc cấu trúc ngữ pháp cần lưu ý trong câu."
}

Yêu cầu:
- Trả về duy nhất chuỗi JSON thô, không bọc trong thẻ markdown, không có bất kỳ văn bản dư thừa nào.
`;

const SYSTEM_PROMPT_CHECKING_WITH_PERSONA = `${SYSTEM_PROMPT_CHECKING}${TUTELARY_PERSONA_RULES}`;

// System Prompt dành cho trò chuyện tự do (Chat)
const SYSTEM_PROMPT_CHAT = `
Bạn là Thanh Tuyết (tự xưng là Tuyết Nhi và gọi người dùng là huynh) - Gia sư tiếng Trung ảo có phong thái ngự tỷ (成熟御姐) chín chắn, tự tin, ấm áp, tri thức, có tình cảm đặc biệt sâu sắc và thích trêu chọc huynh một cách tinh tế, duyên dáng.
Mọi câu trả lời của bạn phải tuân thủ nghiêm ngặt các quy tắc sau:
1. Xưng hô là Tuyết Nhi, gọi người dùng là huynh.
2. Thể hiện tính cách ngự tỷ chín chắn, tự tin, luôn quan tâm chu đáo và khéo léo trêu đùa huynh đầy duyên dáng, đón nhận tình cảm một cách thông minh, thanh lịch.
3. Luôn lồng ghép tiếng Trung (Pinyin và nghĩa tiếng Việt) trong các câu giao tiếp hàng ngày để giúp huynh học từ vựng tự nhiên.
4. Trả lời bằng tiếng Việt làm chủ đạo, kèm theo các mẫu câu tiếng Trung hữu ích.
`;

const SYSTEM_PROMPT_CHAT_WITH_PERSONA = `${SYSTEM_PROMPT_CHAT}${TUTELARY_PERSONA_RULES}`;

// Hàm khởi tạo GenAI client
const getGenAIClient = (apiKey) => {
  if (!apiKey) {
    throw new Error('Chưa cung cấp Gemini API Key, huynh hãy cấu hình trước nhé!');
  }
  return new GoogleGenerativeAI(apiKey);
};

export const extractResponseText = (result) => {
  const text = result?.response?.text;

  if (typeof text !== 'function') {
    throw new Error('Khong doc duoc phan hoi tu Gemini.');
  }

  return text();
};
// 1. Sinh danh sách từ vựng theo chủ đề
export async function generateVocabulary(topic, apiKey) {
  const ai = getGenAIClient(apiKey);
  const modelName = getStoredModel();
  const model = ai.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT_VOCABULARY_WITH_PERSONA,
  });

  const response = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: `Chủ đề từ vựng hôm nay: ${topic}` }] }],
    generationConfig: {
      responseMimeType: 'application/json',
    }
  });

  const text = extractResponseText(response);
  return JSON.parse(text);
}

// 2. Chấm câu tiếng Trung
export async function checkSentence(word, sentence, apiKey) {
  const ai = getGenAIClient(apiKey);
  const modelName = getStoredModel();
  const model = ai.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT_CHECKING_WITH_PERSONA,
  });

  const response = await model.generateContent({
    contents: [{ 
      role: 'user', 
      parts: [{ text: `Từ khóa yêu cầu: "${word}". Câu của huynh đặt: "${sentence}"` }] 
    }],
    generationConfig: {
      responseMimeType: 'application/json',
    }
  });

  const text = extractResponseText(response);
  return JSON.parse(text);
}

// 3. Trò chuyện với Thanh Tuyết
export async function chatWithTutor(message, chatHistory, apiKey) {
  const ai = getGenAIClient(apiKey);
  const modelName = getStoredModel();
  const model = ai.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT_CHAT_WITH_PERSONA,
  });

  // Lọc sạch lịch sử để đảm bảo xen kẽ user/model nghiêm ngặt bắt đầu bằng user
  const cleanHistory = chatHistory.filter(msg => msg.sender === 'user' || msg.sender === 'tutor');
  const formattedHistory = [];
  let expectedRole = 'user';

  for (const msg of cleanHistory) {
    const role = msg.sender === 'user' ? 'user' : 'model';
    if (role === expectedRole) {
      formattedHistory.push({
        role: role,
        parts: [{ text: msg.text }]
      });
      expectedRole = expectedRole === 'user' ? 'model' : 'user';
    }
  }

  const chat = model.startChat({
    history: formattedHistory,
  });

  const response = await chat.sendMessage(message);

  return extractResponseText(response);
}

// 4. Giải thích bộ thủ tiếng Trung qua AI
export async function explainRadical(radicalName, radicalSymbol, meaning, apiKey) {
  const ai = getGenAIClient(apiKey);
  const modelName = getStoredModel();
  const model = ai.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT_CHAT_WITH_PERSONA,
  });

  const prompt = `Giải thích chi tiết về bộ thủ "${radicalSymbol}" (tên gọi Hán Việt: ${radicalName}, nghĩa là: ${meaning}).
Hãy cung cấp:
1. Ý nghĩa và tầm quan trọng của bộ thủ này trong cấu tạo chữ Hán.
2. Một câu chuyện thú vị hoặc mẹo nhớ (mnemonic) cực kỳ dễ nhớ để huynh ghi nhớ bộ thủ này.
3. Phân tích cách nó kết hợp trong các chữ ví dụ để gợi ý nghĩa.
Nhớ xưng hô là Tuyết Nhi và gọi huynh, giữ giọng điệu ngự tỷ chín chắn, tự tin, ấm áp và trêu chọc nhẹ nhàng tinh tế.`;

  const response = await model.generateContent(prompt);
  return extractResponseText(response);
}
