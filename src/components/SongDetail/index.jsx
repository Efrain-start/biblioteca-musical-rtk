import { useParams, Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

const BASE_URL = "https://theaudiodb.com/api/v1/json/2";

export default function SongDetail() {
  const { id } = useParams();

  const url = `${BASE_URL}/album.php?m=${id}`;
  const { data, loading, error, refetch } = useFetch(url);

  if (loading) {
    return <p>Cargando detalles...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Hubo un problema al cargar los detalles.</p>
        <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>
          Detalle técnico: {error}
        </p>
        <button onClick={refetch}>Reintentar</button>
        <p>
          <Link to="/">&larr; Volver a la búsqueda</Link>
        </p>
      </div>
    );
  }

  const album = data?.album?.[0];

  if (!album) {
    return (
      <div>
        <p>No se encontró información para este álbum.</p>
        <p>
          <Link to="/">&larr; Volver a la búsqueda</Link>
        </p>
      </div>
    );
  }

  return (
    <section className="song-detail">
      <p>
        <Link to="/">&larr; Volver a la búsqueda</Link>
      </p>

      <h2>{album.strAlbum}</h2>
      <p>Artista: {album.strArtist}</p>
      {album.intYearReleased && <p>Año: {album.intYearReleased}</p>}
      {album.strGenre && <p>Género: {album.strGenre}</p>}

      {album.strAlbumThumb && (
        <img
          className="song-detail__thumb"
          src={album.strAlbumThumb}
          alt={album.strAlbum}
        />
      )}

      {album.strDescriptionES && (
        <p style={{ marginTop: "1rem" }}>{album.strDescriptionES}</p>
      )}

      {!album.strDescriptionES && album.strDescriptionEN && (
        <p style={{ marginTop: "1rem" }}>{album.strDescriptionEN}</p>
      )}
    </section>
  );
}
