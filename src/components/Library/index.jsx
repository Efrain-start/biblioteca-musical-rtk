// src/components/Library/index.jsx
import { LibraryWrapper, LibraryGrid, EmptyText } from "./LibraryStyles";
import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../../redux/libraryActions";

export default function Library() {
  // Todo el estado global ES la biblioteca (array de canciones)
  const librarySongs = useSelector((state) => state);
  const dispatch = useDispatch();

  if (!librarySongs || librarySongs.length === 0) {
    return (
      <LibraryWrapper>
        <EmptyText>
          Tu biblioteca está vacía. Agrega canciones desde los resultados.
        </EmptyText>
      </LibraryWrapper>
    );
  }

  return (
    <LibraryWrapper>
      <h2>Mi biblioteca</h2>
      <LibraryGrid>
        {librarySongs.map((song) => (
          <article key={song.id}>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            <p>{song.album}</p>
            <button onClick={() => dispatch(removeSong(song.id))}>
              Eliminar
            </button>
          </article>
        ))}
      </LibraryGrid>
    </LibraryWrapper>
  );
}
