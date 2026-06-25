import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedImages =
      JSON.parse(localStorage.getItem("promptpixImages")) || [];
    setHistory(savedImages);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("promptpixImages");
    setHistory([]);
  };

  return (
    <section id="history" className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Prompt History</h2>
          <p className="text-slate-400 mt-2">
            Recently generated prompt records.
          </p>
        </div>

        <button
          onClick={clearHistory}
          className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl flex items-center gap-2"
        >
          <Trash2 size={18} />
          Clear
        </button>
      </div>

      {history.length === 0 ? (
        <div className="bg-white/10 border border-white/10 rounded-3xl p-8 text-slate-400 text-center">
          No prompt history available.
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 border border-white/10 rounded-2xl p-5"
            >
              <p className="text-slate-300">{item.prompt}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default History;