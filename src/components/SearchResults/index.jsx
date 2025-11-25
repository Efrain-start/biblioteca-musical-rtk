import { Link } from "react-router-dom";
import "./styles.css";

export default function SearchResults({ albums = [] }) {
  if (!albums.length) {
    return <p className="search__empty">Sin resultados…</p>;
  }

  return (
    <div className="search">
      {albums.map((album) => (
        <article key={album.idAlbum} className="album-card">
          {album.strAlbumThumb && (
            <img
              src={album.strAlbumThumb}
              alt={album.strAlbum}
              className="album-thumb"
            />
          )}

          <div className="album-info">
            <h3>{album.strAlbum}</h3>
            <p>{album.strArtist}</p>

            <Link className="detail-link" to={`/song/${album.idAlbum}`}>
              Ver detalles
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
