import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import SearchResults from "../src/components/SearchResults";
import theme from "../src/styles/theme";

import { addSong } from "../src/redux/slices/librarySlice";

const mockDispatch = jest.fn();
let mockState = {
  search: { results: [], loading: false, error: null },
};

// ✅ Mock react-router-dom SOLO para Link (evita crash de ESM en Jest)
jest.mock("react-router-dom", () => {
  const React = require("react");
  return {
    Link: ({ to, children }) => React.createElement("a", { href: to }, children),
  };
});

jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: (selectorFn) => selectorFn(mockState),
}));

jest.mock("../src/redux/slices/librarySlice", () => ({
  addSong: jest.fn(),
}));

function renderUI() {
  return render(
    <ThemeProvider theme={theme}>
      <SearchResults />
    </ThemeProvider>
  );
}

describe("SearchResults", () => {
  beforeEach(() => {
    mockDispatch.mockClear();
    addSong.mockClear();
    mockState = { search: { results: [], loading: false, error: null } };
  });

  test("muestra Cargando... cuando loading=true", () => {
    mockState = { search: { results: [], loading: true, error: null } };
    renderUI();
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();
  });

  test("muestra Error cuando hay error", () => {
    mockState = { search: { results: [], loading: false, error: "Falló" } };
    renderUI();
    expect(screen.getByText(/error:\s*falló/i)).toBeInTheDocument();
  });

  test("muestra mensaje cuando no hay resultados", () => {
    renderUI();
    expect(screen.getByText(/no hay resultados/i)).toBeInTheDocument();
  });

  test("renderiza resultados y link", () => {
    mockState = {
      search: {
        loading: false,
        error: null,
        results: [
          { idAlbum: "123", strAlbum: "Parachutes", strArtist: "Coldplay" },
        ],
      },
    };

    renderUI();

    expect(screen.getByText("Parachutes")).toBeInTheDocument();
    expect(screen.getByText("Coldplay")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /ver detalles/i });
    expect(link).toHaveAttribute("href", "/song/123");
  });

  test("clic en 'Agregar a mi biblioteca' despacha addSong con payload correcto", () => {
    mockState = {
      search: {
        loading: false,
        error: null,
        results: [{ idAlbum: "999", strAlbum: "25", strArtist: "Adele" }],
      },
    };

    addSong.mockReturnValue({ type: "library/addSong" });

    renderUI();

    fireEvent.click(
      screen.getByRole("button", { name: /agregar a mi biblioteca/i })
    );

    expect(addSong).toHaveBeenCalledWith({
      id: "999",
      title: "25",
      artist: "Adele",
    });

    expect(mockDispatch).toHaveBeenCalledWith({ type: "library/addSong" });
  });
});
