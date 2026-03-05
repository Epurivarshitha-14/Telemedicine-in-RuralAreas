
import { GoogleGenAI, Type } from "@google/genai";
import type { SymptomAnalysisResult, MedicineInfo } from '../types';

// FIX: Initialize GoogleGenAI with a named apiKey parameter as per guidelines.
const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

const symptomAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        potentialConditions: {
            type: Type.ARRAY,
            description: 'A list of potential medical conditions based on the symptoms, from most likely to least likely.',
            items: {
                type: Type.OBJECT,
                properties: {
                    name: {
                        type: Type.STRING,
                        description: 'The name of the potential condition.'
                    },
                    description: {
                        type: Type.STRING,
                        description: 'A brief, easy-to-understand description of the condition.'
                    },
                    severity: {
                        type: Type.STRING,
                        description: 'A simple severity rating (e.g., "Low", "Medium", "High").'
                    }
                },
                required: ['name', 'description', 'severity']
            }
        },
        recommendedSpecialist: {
            type: Type.STRING,
            description: 'The type of medical specialist recommended for consultation (e.g., "General Physician", "Cardiologist").'
        },
        firstAidSteps: {
            type: Type.ARRAY,
            description: 'A list of immediate, simple first-aid or self-care steps the user can take.',
            items: { type: Type.STRING }
        },
        disclaimer: {
            type: Type.STRING,
            description: 'A mandatory disclaimer stating that this is not a medical diagnosis and the user should consult a doctor.'
        }
    },
    required: ['potentialConditions', 'recommendedSpecialist', 'firstAidSteps', 'disclaimer']
};


export const getSymptomAnalysis = async (symptoms: string): Promise<SymptomAnalysisResult> => {
    const prompt = `
        Analyze the following user-reported symptoms and provide a potential analysis. 
        The user is not a medical professional, so use simple, clear language.
        Do not provide a definitive diagnosis. Always include a strong disclaimer.

        Symptoms: "${symptoms}"

        Based on these symptoms, provide:
        1. A few potential conditions, each with a brief description and a severity level (Low, Medium, High).
        2. A recommendation for the type of specialist to consult.
        3. Simple, safe first-aid or self-care steps.
        4. A clear disclaimer that this AI analysis is not a substitute for professional medical advice.
    `;

    try {
        // FIX: Use ai.models.generateContent instead of a deprecated method.
        // Use gemini-2.5-flash model.
        // Configure for JSON output with a specific schema.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: symptomAnalysisSchema,
            },
        });
        
        // FIX: Extract text directly from response.text and parse it.
        const jsonText = response.text;
        const result = JSON.parse(jsonText) as SymptomAnalysisResult;
        return result;

    } catch (error) {
        console.error("Error getting symptom analysis from Gemini API:", error);
        throw new Error("Failed to analyze symptoms. The AI service may be temporarily unavailable.");
    }
};

const medicineInfoSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: 'The brand name or generic name of the medicine identified in the image.'
        },
        uses: {
            type: Type.ARRAY,
            description: 'A list of the primary medical uses for this medicine.',
            items: { type: Type.STRING }
        },
        sideEffects: {
            type: Type.ARRAY,
            description: 'A list of common side effects.',
            items: { type: Type.STRING }
        },
        dosage: {
            type: Type.STRING,
            description: 'General dosage information. Should include a warning to follow the doctor\'s prescription.'
        },
        warnings: {
            type: Type.ARRAY,
            description: 'A list of important warnings or contraindications.',
            items: { type: Type.STRING }
        },
        disclaimer: {
            type: Type.STRING,
            description: 'A mandatory disclaimer stating that this information is for reference only and the user should consult a healthcare professional.'
        }
    },
    required: ['name', 'uses', 'sideEffects', 'dosage', 'warnings', 'disclaimer']
};

export const getMedicineInfoFromImage = async (base64Image: string, mimeType: string): Promise<MedicineInfo> => {
    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType: mimeType,
        },
    };

    const textPart = {
        text: `
        Identify the medicine in this image. It could be a pill, a box, or a bottle.
        Provide information about it in JSON format.
        If the image is not clear or is not a medicine, indicate that in the name and provide empty arrays for other fields.
        The information should include:
        1. The medicine's name (brand or generic).
        2. Its primary uses.
        3. Common side effects.
        4. General dosage information.
        5. Important warnings.
        6. A strong disclaimer to consult a doctor.
        `
    };

    try {
        // FIX: Use ai.models.generateContent with multipart content (image and text).
        // Use gemini-2.5-flash model for multi-modal input.
        // Configure for JSON output.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: medicineInfoSchema,
            },
        });

        // FIX: Extract text directly from response.text and parse.
        const jsonText = response.text;
        const result = JSON.parse(jsonText) as MedicineInfo;
        return result;

    } catch (error) {
        console.error("Error getting medicine info from Gemini API:", error);
        throw new Error("Failed to identify medicine from the image. The AI service may be unavailable or the image may be unclear.");
    }
};
