import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import Header from "../src/components/Header";
import theme from "../src/styles/theme"; 

describe("Header", () => {
  test("muestra el título Biblioteca Musical", () => {
    render(
      <ThemeProvider theme={theme}>
        <Header />
      </ThemeProvider>
    );

    expect(screen.getByText(/biblioteca musical/i)).toBeInTheDocument();
  });
});
