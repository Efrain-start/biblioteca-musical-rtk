import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const PROXY = "https://api.allorigins.win/raw?url=";

// 🔹 Thunk asíncrono usando el mismo patrón que useFetch
export const fetchSongs = createAsyncThunk(
  "search/fetchSongs",
  async (searchTerm, { rejectWithValue }) => {
    try {
      if (!searchTerm) return [];

      // URL REAL de la API (sin proxy)
      // Usamos búsqueda de álbumes; aquí puedes cambiar de endpoint si en tu proyecto era otro
      const apiUrl = `https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${searchTerm}`;

      // Pasamos por el proxy, igual que en useFetch
      const finalUrl = PROXY + encodeURIComponent(apiUrl);
      console.log("[fetchSongs] Fetching:", finalUrl);

      const res = await fetch(finalUrl);

      if (!res.ok) {
        const msg = `Error HTTP ${res.status} (${res.statusText})`;
        throw new Error(msg);
      }

      const json = await res.json();

      // Para búsqueda de álbumes, la propiedad que llega es json.album
      const results = json.album || [];

      return results;
    } catch (err) {
      console.error("[fetchSongs] Error:", err);
      return rejectWithValue(err.message || "Failed to fetch");
    }
  }
);

const initialState = {
  results: [],
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    resetResults: (state) => {
      state.results = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error al buscar canciones";
      });
  },
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;
