import styled from "styled-components";

export const SongCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
`;

export const SongMeta = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SongTitle = styled.strong`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const SongArtist = styled.span`
  opacity: 0.8;
`;

export const SongAlbum = styled.span`
  opacity: 0.6;
`;

export const SongRight = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(2)};
  align-items: center;
`;

export const Duration = styled.span`
  opacity: 0.7;
  font-size: 0.85rem;
`;

export const SongButton = styled.button`
  padding: 0.4rem 0.7rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: ${({ theme }) => theme.radius};
  border: none;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const SongButtonDanger = styled(SongButton)`
  background: ${({ theme }) => theme.colors.danger};
`;
