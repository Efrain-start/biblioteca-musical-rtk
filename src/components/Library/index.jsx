import { useDispatch, useSelector } from "react-redux";
import { removeSong } from "../../redux/slices/librarySlice";

const Library = () => {
  const dispatch = useDispatch();
  const songs = useSelector((state) => state.library.songs);

  if (!songs || songs.length === 0) {
    return <p>Tu biblioteca está vacía. Agrega canciones desde los resultados.</p>;
  }

  return (
    <section>
      <h2>Mi biblioteca</h2>
      <ul>
        {songs.map((song) => (
          <li key={song.id || song.idTrack}>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>

            <button
              onClick={() =>
                dispatch(removeSong(song.id || song.idTrack))
              }
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Library;
