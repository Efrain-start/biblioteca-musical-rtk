import {
  SongCard,
  SongMeta,
  SongTitle,
  SongArtist,
  SongAlbum,
  SongRight,
  SongButton,
  SongButtonDanger,
  Duration,
} from "./SongStyles";

export default function Song({
  song,
  actionLabel,
  onAction,
  disabled = false,
  secondaryActionLabel,
  onSecondaryAction,
}) {
  const { title, artist, album, duration } = song;

  return (
    <SongCard>
      <SongMeta>
        <SongTitle>{title}</SongTitle>
        <SongArtist>{artist}</SongArtist>
        <SongAlbum>· {album}</SongAlbum>
      </SongMeta>

      <SongRight>
        <Duration>{duration}</Duration>

        {actionLabel && (
          <SongButton
            onClick={() => onAction?.(song)}
            disabled={disabled}
            aria-disabled={disabled}
          >
            {disabled ? "Ya está en biblioteca" : actionLabel}
          </SongButton>
        )}

        {secondaryActionLabel && (
          <SongButtonDanger
            onClick={() => onSecondaryAction?.(song.id)}
          >
            {secondaryActionLabel}
          </SongButtonDanger>
        )}
      </SongRight>
    </SongCard>
  );
}
