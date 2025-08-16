import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface Recipe {
  id: string;
  title: string;
  image: string;
  sourceUrl: string;
}

interface RecipesState {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
}

const initialState: RecipesState = {
  recipes: [],
  loading: false,
  error: null,
};

export const fetchRecipes = createAsyncThunk<
  Recipe[],
  { query: string; cuisine?: string; type?: string },
  { rejectValue: string }
>("recipes/fetchRecipes", async (params, { rejectWithValue }) => {
  try {
    const response = await axios.get(import.meta.env.VITE_RAPIDAPI_ENDPOINT, {
      params: {
        query: params.query,
        cuisine: params.cuisine,
        type: params.type,
      },
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
        "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST,
        Accept: "application/json",
      },
    });

    console.log("Fetched recipes:", response.data);

    if (!response.data || !response.data.results) {
      return rejectWithValue("No recipes found");
    }

    const recipesArray: Recipe[] = response.data.results.map((item: any) => ({
      id: item.id.toString(),
      title: item.title,
      image: item.image,
      sourceUrl: item.sourceUrl || item.sourceUrl || "", 
    }));

    return recipesArray;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Failed to fetch recipes"
    );
  }
});

const recipesSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    clearRecipes: (state) => {
      state.recipes = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchRecipes.fulfilled,
        (state, action: PayloadAction<Recipe[]>) => {
          state.recipes = action.payload;
          state.loading = false;
        }
      )
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error fetching recipes";
      });
  },
});

export const { clearRecipes } = recipesSlice.actions;
export default recipesSlice.reducer;
