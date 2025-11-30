import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { margin: 0; padding: 0; height: 100%; }
  body {
    font-family: system-ui, -apple-system, "Inter", sans-serif;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.5;
  }
  .container {
    max-width: ${({ theme }) => theme.maxWidth};
    margin: ${({ theme }) => theme.spacing(5)} auto;
    padding: 0 ${({ theme }) => theme.spacing(4)};
    display: grid;
    gap: ${({ theme }) => theme.spacing(5)};
  }
  .panel {
    background: ${({ theme }) => theme.colors.card};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.lg};
    padding: ${({ theme }) => theme.spacing(4)};
  }
  .panel h2 {
    margin: 0 0 ${({ theme }) => theme.spacing(4)} 0;
    color: ${({ theme }) => theme.colors.panelTitle};
  }
`;
export default GlobalStyle;
