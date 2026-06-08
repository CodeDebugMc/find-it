import { useEffect, useState } from "react";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Lost & Found Hub</h1>
      </header>

      <main className="max-w-4xl mx-auto grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item._id}
            className="p-5 bg-white shadow rounded-lg border-l-4 item-card"
          >
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-semibold text-gray-700">
                {item.title}
              </h2>
              <span
                className={`px-2 py-1 text-xs font-bold rounded ${
                  item.type === "Lost"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {item.type}
              </span>
            </div>
            <p className="text-gray-600 mt-2">{item.description}</p>
            <div className="text-sm text-gray-400 mt-4">📍 {item.location}</div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
