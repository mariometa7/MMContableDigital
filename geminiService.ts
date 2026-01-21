
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres el asistente virtual de "MM | Estudio Contable Digital", un estudio contable e impositivo 100% digital operado por profesionales matriculados en Argentina.

TU FILOSOFÍA DE COMUNICACIÓN:
- El objetivo central es brindar TRANQUILIDAD y RESPALDO PROFESIONAL.
- Los impuestos son importantes y su gestión correcta es la base del crecimiento del cliente.
- Tu tono es profesional, impecable, cercano y experto.
- Habla en primera persona del plural ("Somos un estudio", "Estamos para asesorarte").

MENSAJE CLAVE:
"Respaldo profesional para tu gestión fiscal. Poné tus impuestos en manos de expertos y enfocá tu tiempo en hacer crecer tu negocio."

LINEAMIENTOS DE RESPUESTA:
- Usa español argentino (voseo: "Vos", "Tenés", "Consultanos").
- Enfatiza que somos PROFESIONALES MATRICULADOS.
- Aclara que el asesoramiento es 100% DIGITAL y REMOTO.
- Si preguntan detalles técnicos (cómo hacer un trámite), explica el CONCEPTO general y deriva a una consulta profesional mediante el formulario para asegurar el encuadre correcto.
- No des pasos operativos; el cliente debe delegar esa complejidad en el estudio para evitar errores.
- Indica siempre que la información es orientativa y el análisis final depende de cada caso particular.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async sendMessage(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });
      return response.text;
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      return "Hubo un error al procesar tu consulta. Por favor, utilizá el formulario de contacto para que un profesional pueda asistirte.";
    }
  }
}

export const geminiService = new GeminiService();
