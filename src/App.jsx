import { ThemeProvider } from "styled-components";
import GlobalStyle from "./styles/GlobalStyle";
import theme from "./styles/theme";


// src/App.jsx
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Library from "./components/Library";
import SearchResults from "./components/SearchResults";
import SearchBar from "./components/SearchBar";
import SongDetail from "./components/SongDetail";

import { useFetch } from "./hooks/useFetch";

const BASE_URL = "https://theaudiodb.com/api/v1/json/2";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [apiUrl, setApiUrl] = useState(null);
  const [library, setLibrary] = useState([]);
  
  const { data, loading, error, refetch } = useFetch(apiUrl);
  const albums = data?.album || [];

  const handleSearch = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setSearchTerm(trimmed);

    const url = `${BASE_URL}/searchalbum.php?s=${encodeURIComponent(trimmed)}`;
    setApiUrl(url);
  };

  const handleRemoveFromLibrary = (id) => {
    setLibrary((prev) => prev.filter((item) => item.id !== id));
  };

 return (
  <ThemeProvider theme={theme}>
    <GlobalStyle />

    <Header title="Biblioteca Musical (API + Hooks)" />

    <Routes>
      {/* Página principal */}
      <Route
        path="/"
        element={
          <main className="container">
            <section className="panel">
              <h2>Buscar artista</h2>

              <SearchBar onSearch={handleSearch} initialValue={searchTerm} />

              {loading && <p>Cargando...</p>}

              {error && (
                <div>
                  <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>
                  <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>
                    Detalle técnico: {error}
                  </p>
                  <button onClick={refetch}>Reintentar</button>
                </div>
              )}

              {!loading && !error && <SearchResults albums={albums} />}

              {!loading && !error && searchTerm && albums.length === 0 && (
                <p>No se encontraron resultados para "{searchTerm}".</p>
              )}
            </section>

            <section className="panel">
              <h2>Mi biblioteca</h2>
              <Library songs={library} onRemove={handleRemoveFromLibrary} />
            </section>
          </main>
        }
      />

      {/* Detalle de "canción" (aquí uso detalle de álbum) */}
      <Route path="/song/:id" element={<SongDetail />} />
    </Routes>
  </ThemeProvider>
);}

