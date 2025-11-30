// src/components/Library/index.jsx
import Song from "../Song";
import { LibraryWrapper, LibraryGrid, EmptyText } from "./LibraryStyles";

export default function Library({ songs = [], onRemove }) {
  if (!songs.length) {
    return (
      <LibraryWrapper>
        <EmptyText>Aún no agregas canciones.</EmptyText>
      </LibraryWrapper>
    );
  }

  return (
    <LibraryWrapper>
      <LibraryGrid>
        {songs.map((song) => (
          <Song
            key={song.id}
            song={song}
            secondaryActionLabel="Quitar"
            onSecondaryAction={onRemove}
          />
        ))}
      </LibraryGrid>
    </LibraryWrapper>
  );
}
