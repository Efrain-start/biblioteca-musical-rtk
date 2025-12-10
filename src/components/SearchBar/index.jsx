import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSongs } from "../../redux/slices/searchSlice";

const SearchBar = () => {
  const [term, setTerm] = useState("");
  const dispatch = useDispatch();

  // leemos loading y error del slice search
  const { loading, error } = useSelector((state) => state.search);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term.trim()) return;
    dispatch(fetchSongs(term));
  };

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Busca un artista o álbum"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
    </section>
  );
};

export default SearchBar;
