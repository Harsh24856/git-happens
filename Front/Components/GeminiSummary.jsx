import { useEffect, useState } from "react";
import OpenAI from "openai";
import { jsPDF } from "jspdf";

// Map flag keys to illness names
const FLAG_MAP = {
  flag_0: "Miscarriage",
  flag_1: "Stillbirth",
  flag_2: "Obstructed labour",
  flag_3: "Placenta previa",
  flag_4: "Placental abruption",
  flag_5: "IUGR",
  flag_6: "Eclampsia",
  flag_7: "Postpartum depression",
  flag_8: "Infection",
  flag_9: "Excessive bleeding",
  flag_10: "Multiple pregnancy complication",
  flag_11: "Preterm labour",
  flag_12: "C-section complication",
  flag_13: "Anaemia",
  flag_14: "Short inter-pregnancy interval",
};

export default function Report() {
  const [payload, setPayload] = useState(null);
  const [report, setReport] = useState("Loading report...");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lastPredictionResponse");
      if (stored) {
        setPayload(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Failed reading lastPredictionResponse", e);
    }
  }, []);

  useEffect(() => {
    async function fetchReport() {
      if (!payload?.prediction?.probabilities?.length) return;

      // Convert probabilities into readable text
      const probs = payload.prediction.probabilities[0];
      const lines = Object.entries(probs)
        .filter(([k]) => !k.startsWith("_"))
        .map(([k, v]) => `${FLAG_MAP[k] ?? k}: ${(v * 100).toFixed(1)}%`)
        .join("\n");

      const prompt = `
You are a medical assistant helping doctors interpret pregnancy complication risk predictions.

Here are the predicted probabilities for different conditions (as percentages):

${lines}

Please generate a structured pregnancy risk report with sections:
- Top 3 Risks
- Explanation of Risks
- Suggested Next Steps
- Visit Frequency
- Dietary Suggestions
- Positive Encouragement

⚠️ IMPORTANT: Return plain text only — no markdown (**bold**, --- lines, or # headers).
`;

      try {
        const client = new OpenAI({
          apiKey: import.meta.env.VITE_OPENAI_API_KEY,
          dangerouslyAllowBrowser: true, // ⚠️ only for testing
        });

        const response = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
        });

        setReport(response.choices[0].message.content);
      } catch (err) {
        console.error("OpenAI API error:", err);
        setReport("⚠️ Failed to fetch report. Please try again later.");
      }
    }

    fetchReport();
  }, [payload]);

  const cleanText = (text) => {
    return text
      .replace(/\*\*/g, "") // remove bold markers
      .replace(/---/g, "") // remove separators
      .replace(/#+/g, "") // remove markdown headers
      .trim();
  };

  const downloadPDF = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    // Title
    doc.setFontSize(16);
    doc.text("Pregnancy Risk Report", 40, 50);

    // Clean and format text
    const cleaned = cleanText(report);
    const lines = doc.splitTextToSize(cleaned, 500);

    let y = 80;
    lines.forEach((line) => {
      if (y > 750) {
        doc.addPage();
        y = 60;
      }
      doc.text(line, 40, y);
      y += 14;
    });

    doc.save("Pregnancy_Risk_Report.pdf");
  };

  if (!payload) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Report</h2>
          <p className="mt-4">No report available. Please submit data again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 border">
        <h2 className="text-2xl font-semibold text-blue-700">Pregnancy Risk Report</h2>

        <div className="mt-4 text-gray-700 whitespace-pre-wrap">{cleanText(report)}</div>

        <button
          onClick={downloadPDF}
          className="mt-6 px-4 py-2 rounded bg-green-600 text-white"
        >
          Download Report
        </button>
      </div>
    </div>
  );
}