import React, { useState } from 'react';

function SearchBar({ onResults }) {
    const [query, setQuery] = useState('');

    const handleSearch = async () => {
        try {
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
            const data = await response.json();
            onResults(data.meals || []); 
        } catch (error) {
            console.error("Search failed:", error);
            onResults([]); 
        }
    };

    return (
        <div className="flex gap-2 px-8 py-6 rounded-2xl bg-purple-200 ">
            <input className="p-2 border border-gray-400 rounded w-96 hover:shadow-xl transform hover:scale-[1.02]"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search meals..."
                
            />
            <button
                onClick={handleSearch}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:shadow-xl transform hover:scale-105"
            >
                Search
            </button>
        </div>
    );
}

export default SearchBar;
