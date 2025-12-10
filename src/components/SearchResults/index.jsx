import { useDispatch, useSelector } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";
import { Link } from "react-router-dom";

const SearchResults = () => {
  const dispatch = useDispatch();

  const { results, loading, error } = useSelector((state) => state.search);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  if (!results || results.length === 0) {
    return <p>No hay resultados. Haz una búsqueda para empezar.</p>;
  }

  return (
    <section>
      <h2>Resultados de la búsqueda</h2>
      <ul>
        {results.map((item) => (
          <li key={item.idAlbum}>
            <h3>{item.strAlbum}</h3>
            <p>{item.strArtist}</p>

            {/* Ruta de detalle: ajusta si en tu router se llama distinto */}
            <Link to={`/song/${item.idAlbum}`}>Ver detalles</Link>

            <button
              onClick={() =>
                dispatch(
                  addSong({
                    id: item.idAlbum,
                    title: item.strAlbum,
                    artist: item.strArtist,
                  })
                )
              }
            >
              Agregar a mi biblioteca
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SearchResults;
