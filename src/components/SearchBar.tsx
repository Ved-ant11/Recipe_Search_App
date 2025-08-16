import React, { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { fetchRecipes, clearRecipes } from "../features/recipes/recipesSlice";

export const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    dispatch(clearRecipes());
    dispatch(fetchRecipes({ query: query.trim() }));
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow p-2 rounded border border-gray-300"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
};
