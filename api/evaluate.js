import OpenAI from "openai";

export default async function handler(req, res) {
  try {
    const { claimData, imageBase64 } = req.body;

    const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

    const prompt = `
      You are an AI claims evaluator.
      Policy Status: ${claimData.policyStatus}
      Incident Type: ${claimData.incidentType}
      Provider: ${claimData.provider}
      Incident Date: ${claimData.incidentDate}
      Location: ${claimData.location}
      Photo: ${imageBase64 ? "Image uploaded" : "No photo"}

      Decide: Accepted / Not Eligible / High Rejection Risk
      Give a short reason and next steps.
      Output JSON like: { "status": "...", "reason": "...", "nextSteps": ["step1","step2"] }
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    });

    const aiResponse = JSON.parse(completion.choices[0].message.content);
    res.status(200).json(aiResponse);

  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "Error", reason: "AI failed", nextSteps: [] });
  }
}