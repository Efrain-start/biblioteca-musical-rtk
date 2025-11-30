import styled from "styled-components";

const HeaderWrapper = styled.header`
  background: ${({ theme }) => theme.colors.card};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing(4)};
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.panelTitle};
  font-weight: 600;
`;

export default function Header() {
  return (
    <HeaderWrapper>
      <Title>Biblioteca Musical (API + Hooks)</Title>
    </HeaderWrapper>
  );
}
