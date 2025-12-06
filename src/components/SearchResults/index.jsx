// src/components/SearchResults/index.jsx
import {
  ResultsWrapper,
  ResultsGrid,
  AlbumCard,
  AlbumThumb,
  AlbumInfo,
  DetailLink,
  EmptyText,
} from "./SearchResultsStyles";

// 👉 Redux
import { useDispatch } from "react-redux";
import { addSong } from "../../redux/libraryActions";

export default function SearchResults({ albums = [] }) {
  const dispatch = useDispatch();

  if (!albums.length) {
    return <EmptyText>Sin resultados…</EmptyText>;
  }

  const handleAddToLibrary = (album) => {
    // Armamos el objeto "canción" que se guardará en Redux
    const songForLibrary = {
      id: album.idAlbum,                 // ID único
      title: album.strAlbum,             // Título
      artist: album.strArtist,           // Artista
      album: album.strAlbum,             // Álbum (usamos el mismo nombre)
    };

    dispatch(addSong(songForLibrary));
  };

  return (
    <ResultsWrapper>
      <ResultsGrid>
        {albums.map((album) => (
          <AlbumCard key={album.idAlbum}>
            {album.strAlbumThumb && (
              <AlbumThumb
                src={album.strAlbumThumb}
                alt={`Portada del álbum ${album.strAlbum}`}
              />
            )}

            <AlbumInfo>
              <h3>{album.strAlbum}</h3>
              <p>{album.strArtist}</p>
              <p>Año: {album.intYearReleased || "N/A"}</p>

              <DetailLink to={`/album/${album.idAlbum}`}>
                Ver detalles
              </DetailLink>

              {/* 👇 Nuevo botón para agregar a la biblioteca */}
              <button onClick={() => handleAddToLibrary(album)}>
                Agregar a mi biblioteca
              </button>
            </AlbumInfo>
          </AlbumCard>
        ))}
      </ResultsGrid>
    </ResultsWrapper>
  );
}
