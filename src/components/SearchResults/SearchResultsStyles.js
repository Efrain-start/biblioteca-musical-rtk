// src/components/SearchResults/SearchResultsStyles.js
import styled from "styled-components";
import { Link } from "react-router-dom";

export const ResultsWrapper = styled.section`
  margin-top: 1.5rem;
`;

export const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: ${({ theme }) => theme.spacing(3)};
`;

// Tarjeta del álbum
export const AlbumCard = styled.article`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.radius};
`;

// Imagen del álbum
export const AlbumThumb = styled.img`
  width: 100%;
  border-radius: ${({ theme }) => theme.radius};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`;

// Info (título, artista, etc.)
export const AlbumInfo = styled.div`
  h3 {
    margin: 0;
    font-size: 1.1rem;
    color: ${({ theme }) => theme.colors.panelTitle};
  }

  p {
    margin: 0.3rem 0 1rem;
    opacity: 0.8;
  }
`;

// Link de “Ver detalles”
export const DetailLink = styled(Link)`
  display: inline-block;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    opacity: 0.7;
  }
`;

// Texto cuando no hay resultados
export const EmptyText = styled.p`
  font-style: italic;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.muted};
`;
