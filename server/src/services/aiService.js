import genAI
from "../config/gemini.js";

export async function
analyzeEmergency(message) {

  try {

    const model =
      genAI.getGenerativeModel({

        model:
          "gemini-2.5-flash",

      });

   const prompt = `
You are AstraSafe AI,
an emergency safety assistant.

Safety Score: 85

Situation:
"${message}"

Provide:

Threat Level:
Risk Analysis:
Immediate Actions:
SOS Recommendation:

Use clear bullet points.
`;

    const result =
      await model.generateContent(
        prompt
      );

    const response =
      result.response.text();

    return response;

  } catch (error) {

    console.log(error);

    throw error;

  }

}