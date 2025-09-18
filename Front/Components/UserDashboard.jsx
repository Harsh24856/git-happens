import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:3000/dashboard/last20");
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        setData(json.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const markSurveyed = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/dashboard/survey/${id}`, {
        method: "PATCH",
      });
      if (res.ok) {
        // update state so UI reflects surveyed immediately
        setData((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, surveyed: true } : row
          )
        );
      }
    } catch (err) {
      console.error("Failed to update surveyed:", err);
    }
  };

  if (loading) {
    return <div className="p-6 text-gray-600">⏳ Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">⚠️ Error: {error}</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        📊 Last 20 Insertions
      </h1>
      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Age</th>
              <th className="px-4 py-3">Past Pregnancies</th>
              <th className="px-4 py-3">Mother BG</th>
              <th className="px-4 py-3">Father BG</th>
              <th className="px-4 py-3">Mother Medical BG</th>
              <th className="px-4 py-3">Father Medical BG</th>
              <th className="px-4 py-3">Delivery Type</th>
              <th className="px-4 py-3">Haemoglobin</th>
              <th className="px-4 py-3">Created At</th>
              <th className="px-4 py-3">Reminder Date</th>
              <th className="px-4 py-3">Surveyed</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td className="px-4 py-3 text-center text-gray-500" colSpan="13">
                  No rows found
                </td>
              </tr>
            ) : (
              data.map((row) => {
                const createdAt = new Date(row.created_at);
                const reminderDate = new Date(createdAt);
                reminderDate.setMonth(reminderDate.getMonth() + 9);

                return (
                  <tr
                    key={row.id}
                    className="hover:bg-gray-50 border-b last:border-none"
                  >
                    <td className="px-4 py-3">{row.id}</td>
                    <td className="px-4 py-3">{row.name}</td>
                    <td className="px-4 py-3">{row.age}</td>
                    <td className="px-4 py-3">{row.past_pregnancy_count}</td>
                    <td className="px-4 py-3">{row.blood_group_mother}</td>
                    <td className="px-4 py-3">{row.blood_group_father}</td>
                    <td className="px-4 py-3">{row.medical_bg_mother}</td>
                    <td className="px-4 py-3">{row.medical_bg_father}</td>
                    <td className="px-4 py-3">{row.delivery_type}</td>
                    <td className="px-4 py-3">{row.haemoglobin}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {createdAt.toLocaleDateString()}
                    </td>
                    <td
                      className={`px-4 py-3 font-semibold ${
                        reminderDate < new Date()
                          ? "text-red-600"
                          : "text-blue-600"
                      }`}
                    >
                      {reminderDate.toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => markSurveyed(row.id)}
                        disabled={row.surveyed}
                        className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                          row.surveyed
                            ? "bg-green-500 border-green-600 cursor-default"
                            : "bg-white border-gray-400 hover:bg-green-100"
                        }`}
                      >
                        {row.surveyed && (
                          <span className="text-white font-bold">✓</span>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}