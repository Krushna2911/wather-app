import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
          placeholder="Enter city name..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm
                     text-gray-800 placeholder-gray-400 text-base
                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                     transition"
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !city.trim()}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300
                     text-white font-medium rounded-xl shadow-sm
                     transition disabled:cursor-not-allowed"
        >
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </div>
  );
}