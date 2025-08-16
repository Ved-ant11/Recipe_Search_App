import React from "react";
import { SearchBar } from "./components/SearchBar";
import { RecipeList } from "./components/RecipeList";

const App: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Recipe Search</h1>
      <SearchBar />
      <RecipeList />
    </div>
  );
};

export default App;
