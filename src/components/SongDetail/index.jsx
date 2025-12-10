// src/components/SongDetail/index.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SongDetail = () => {
  const { id } = useParams(); // viene desde /song/:id
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSongDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        // Ejemplo de endpoint para detalle (ajusta a tu API real)
        const url = `https://theaudiodb.com/api/v1/json/2/album.php?m=${id}`;

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Error al obtener detalles");
        }
        const data = await response.json();

        // Ajusta según la estructura de respuesta
        const album = data.album && data.album[0];
        setSong(album || null);
      } catch (err) {
        setError(err.message || "Error al obtener detalles");
      } finally {
        setLoading(false);
      }
    };

    fetchSongDetail();
  }, [id]);

  if (loading) return <p>Cargando detalles...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!song) return <p>No se encontraron detalles para esta canción/álbum.</p>;

  return (
    <section>
      <h2>{song.strAlbum}</h2>
      <p>Artista: {song.strArtist}</p>
      {song.intYearReleased && <p>Año: {song.intYearReleased}</p>}
      {song.strGenre && <p>Género: {song.strGenre}</p>}
      {song.strDescriptionEN && <p>{song.strDescriptionEN}</p>}
    </section>
  );
};

export default SongDetail;
