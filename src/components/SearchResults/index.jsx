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

export default function SearchResults({ albums = [] }) {
  
  if (!albums.length) {
    return <EmptyText>Sin resultados…</EmptyText>;
  }

  return (
    <ResultsWrapper>
      <ResultsGrid>
        {albums.map((album) => (
          <AlbumCard key={album.idAlbum}>
            {album.strAlbumThumb && (
              <AlbumThumb
                src={album.strAlbumThumb}
                alt={album.strAlbum}
              />
            )}

            <AlbumInfo>
              <h3>{album.strAlbum}</h3>
              <p>{album.strArtist}</p>

              <DetailLink to={`/song/${album.idAlbum}`}>
                Ver detalles
              </DetailLink>
            </AlbumInfo>
          </AlbumCard>
        ))}
      </ResultsGrid>
    </ResultsWrapper>
  );
}
