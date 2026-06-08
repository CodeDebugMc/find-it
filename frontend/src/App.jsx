import { useState, useEffect } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "lost",
    location: "",
    contact: "",
  });

  // Fetch all items from Node Backend
  const fetchItems = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/items");
      const data = await response.json();
      setItems(data);
    } catch (err) {
      console.error("Error pulling data:", err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setForm({
          title: "",
          description: "",
          status: "lost",
          location: "",
          contact: "",
        });
        fetchItems(); // Refresh the list
      }
    } catch (err) {
      console.error("Error uploading report:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-indigo-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">Lost & Found Hub</h1>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-8">
        {/* Report Form */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-bold mb-4 text-indigo-600">
            Report an Item
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Item Title
              </label>
              <input
                type="text"
                placeholder="e.g. iPhone 15 Pro"
                required
                className="w-full p-2 border rounded focus:outline-indigo-500"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Status</label>
              <select
                className="w-full p-2 border rounded focus:outline-indigo-500"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="lost">Lost</option>
                <option value="found">Found</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Campus Library"
                required
                className="w-full p-2 border rounded focus:outline-indigo-500"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Contact Details
              </label>
              <input
                type="text"
                placeholder="Email or Phone Number"
                required
                className="w-full p-2 border rounded focus:outline-indigo-500"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Description
              </label>
              <textarea
                placeholder="Provide unique features, colors, etc."
                required
                rows="3"
                className="w-full p-2 border rounded focus:outline-indigo-500"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded transition shadow"
            >
              Submit Report
            </button>
          </form>
        </div>

        {/* Listings Board */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-2xl font-bold mb-2">Active Board Listings</h2>
          {items.length === 0 ? (
            <p className="text-gray-500 italic">
              No items reported yet. The board is perfectly clean.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="bg-white border rounded-lg p-5 shadow-sm hover:shadow transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold truncate">
                        {item.title}
                      </h3>
                      <span
                        className={`text-xs uppercase px-2 py-1 rounded font-bold tracking-wider ${item.status === "lost" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500 border-t pt-2 mt-2 space-y-1">
                    <p>
                      📍 <strong>Location:</strong> {item.location}
                    </p>
                    <p>
                      📞 <strong>Contact:</strong> {item.contact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
