import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PrePegOp() {
  const navigate = useNavigate();
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lastPredictionResponse");
      if (stored) {
        setPayload(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Failed reading lastPredictionResponse from localStorage", e);
    }
  }, []);

  if (!payload) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Prediction result</h2>
          <p className="mt-4">No prediction available. Please submit data again.</p>
          <div className="mt-4">
            <button onClick={() => navigate("/pre-peg")} className="bg-orange-600 text-white px-4 py-2 rounded">
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // payload is the full backend response: { ok, id, created_at, record, prediction, prediction_file }
  const { prediction = null, record = null } = payload;
  const predictions = (prediction && prediction.predictions) || [];
  const probabilities = (prediction && prediction.probabilities) || [];
  const risk = (prediction && prediction.risk) || [];

  // Map flag keys to human-friendly illness names (without the "_flag" suffix)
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

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 border">
        <h2 className="text-2xl font-semibold text-orange-700">Prediction Result</h2>

        {record && (
          <div className="mt-4 text-sm text-gray-600">
            <strong>Record:</strong> {record.name ?? "—"} (ID: {record.id ?? "—"})
          </div>
        )}

        <div className="mt-6 space-y-4">
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-medium">Overall Risk Score</h3>
            <div className="text-3xl font-bold text-red-600 mt-2">
              {risk.length ? Number(risk[0]).toFixed(3) : "—"}
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded">
            
            <h3 className="font-medium">Per-label Probabilities</h3>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {probabilities.length && probabilities[0] ? (
                Object.entries(probabilities[0])
                  .filter(([k]) => !k.startsWith("_"))
                  .map(([k, v]) => {
                    const label = FLAG_MAP[k] ?? k;
                    return (
                      <div key={k} className="p-3 bg-white rounded shadow-sm">
                        <div className="text-sm text-gray-700">{label}</div>
                        <div className="text-sm font-semibold mt-1">{(v * 100).toFixed(1)}%</div>
                      </div>
                    );
                  })
              ) : (
                <div className="text-sm text-gray-500">No probabilities available</div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => navigate("/pre-peg")}
            className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-700 transition"
          >
            Back to Form
          </button>
          <button
            onClick={() => navigate("/gemini-summary")}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Get Report
          </button>
        </div>
      </div>
    </div>
  );
}
