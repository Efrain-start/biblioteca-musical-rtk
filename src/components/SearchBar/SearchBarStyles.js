import styled from "styled-components";

export const Form = styled.form`
  display: flex;
  gap: 0.5rem;
`;

export const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 5px;
  flex: 1;
`;

export const Btn = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 5px;
  border: none;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  cursor: pointer;
`;
