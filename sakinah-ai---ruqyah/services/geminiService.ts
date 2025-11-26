import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelId = "gemini-2.5-flash";

// --- Types ---

export interface ScreeningResult {
  category: 'MEDICAL_STRESS' | 'SLEEP_FATIGUE' | 'SPIRITUAL_DISTURBANCE';
  confidence: number;
  analysis: string;
  recommendedVerses: string[];
  zikir: string[];
  selfCareSteps: string[];
}

export interface HouseCleansingPlan {
  summary: string;
  steps: Array<{
    area: string;
    action: string;
    recitation: string;
    time: string;
  }>;
}

export interface ParentingAdvice {
  rootCauseAnalysis: string;
  immediateAction: string;
  spiritualRoutine: string;
  psychologicalTip: string;
}

// --- Service Functions ---

export const analyzeSymptoms = async (
  symptoms: Record<string, any>
): Promise<ScreeningResult> => {
  const prompt = `
    Bertindak sebagai pakar perubatan Islam dan psikologi. Analisis simptom pengguna ini:
    ${JSON.stringify(symptoms)}
    
    Tentukan sama ada ini lebih kepada tekanan emosi (MEDICAL_STRESS), keletihan mental/tidur (SLEEP_FATIGUE), atau kemungkinan gangguan spiritual (SPIRITUAL_DISTURBANCE).
    Berikan nasihat yang seimbang. Jangan menakutkan pengguna. Fokus pada penyembuhan.
    
    Response mestilah dalam format JSON yang sah mengikut skema ini.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, enum: ['MEDICAL_STRESS', 'SLEEP_FATIGUE', 'SPIRITUAL_DISTURBANCE'] },
            confidence: { type: Type.NUMBER, description: "Confidence level 0-100" },
            analysis: { type: Type.STRING },
            recommendedVerses: { type: Type.ARRAY, items: { type: Type.STRING } },
            zikir: { type: Type.ARRAY, items: { type: Type.STRING } },
            selfCareSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["category", "analysis", "recommendedVerses", "zikir", "selfCareSteps"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as ScreeningResult;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Screening Error:", error);
    throw error;
  }
};

export const generateHouseCleansingPlan = async (
  details: string
): Promise<HouseCleansingPlan> => {
  const prompt = `
    Hasilkan pelan pembersihan rumah (Pagar Rumah) secara Islam berdasarkan deskripsi rumah ini: "${details}".
    Berikan langkah demi langkah yang praktikal.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  area: { type: Type.STRING },
                  action: { type: Type.STRING },
                  recitation: { type: Type.STRING },
                  time: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    
    if (response.text) {
        return JSON.parse(response.text) as HouseCleansingPlan;
    }
    throw new Error("Empty response");

  } catch (error) {
    console.error("House Plan Error:", error);
    throw error;
  }
};

export const generateParentingAdvice = async (
  concern: string
): Promise<ParentingAdvice> => {
  const prompt = `
    Seorang ibu/bapa risau tentang anaknya: "${concern}".
    Berikan nasihat gabungan psikologi kanak-kanak dan pendekatan ruqyah syariyyah yang lembut.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rootCauseAnalysis: { type: Type.STRING },
            immediateAction: { type: Type.STRING },
            spiritualRoutine: { type: Type.STRING },
            psychologicalTip: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as ParentingAdvice;
    }
    throw new Error("Empty response");
  } catch (error) {
    console.error("Parenting Advice Error:", error);
    throw error;
  }
};
