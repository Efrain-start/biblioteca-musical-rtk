import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import SearchBar from "../src/components/SearchBar";
import theme from "../src/styles/theme";

// Mock del thunk
import { fetchSongs } from "../src/redux/slices/searchSlice";

// ✅ Mock de react-redux
const mockDispatch = jest.fn();
let mockState = { search: { loading: false, error: null } };

jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: (selectorFn) => selectorFn(mockState),
}));

jest.mock("../src/redux/slices/searchSlice", () => ({
  fetchSongs: jest.fn(),
}));

function renderWithTheme(ui) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

describe("SearchBar", () => {
  beforeEach(() => {
    mockDispatch.mockClear();
    fetchSongs.mockClear();
    mockState = { search: { loading: false, error: null } };
  });

  test("renderiza input y botón", () => {
    renderWithTheme(<SearchBar />);

    expect(
      screen.getByPlaceholderText(/busca un artista o álbum/i)
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /buscar/i })).toBeInTheDocument();
  });

  test("permite escribir en el input", () => {
    renderWithTheme(<SearchBar />);

    const input = screen.getByPlaceholderText(/busca un artista o álbum/i);
    fireEvent.change(input, { target: { value: "coldplay" } });

    expect(input).toHaveValue("coldplay");
  });

  test("al enviar el formulario despacha fetchSongs(term)", () => {
    // fetchSongs debe devolver una action cualquiera para que dispatch la reciba
    fetchSongs.mockReturnValue({ type: "search/fetchSongs" });

    renderWithTheme(<SearchBar />);

    const input = screen.getByPlaceholderText(/busca un artista o álbum/i);
    fireEvent.change(input, { target: { value: "adele" } });

    // Enviar el form: lo más simple es click al botón submit
    fireEvent.click(screen.getByRole("button", { name: /buscar/i }));

    expect(fetchSongs).toHaveBeenCalledTimes(1);
    expect(fetchSongs).toHaveBeenCalledWith("adele");
    expect(mockDispatch).toHaveBeenCalledWith({ type: "search/fetchSongs" });
  });

  test("si el input está vacío, no despacha", () => {
    renderWithTheme(<SearchBar />);

    fireEvent.click(screen.getByRole("button", { name: /buscar/i }));

    expect(fetchSongs).not.toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  test("cuando loading=true, deshabilita el botón y muestra Cargando...", () => {
    mockState = { search: { loading: true, error: null } };

    renderWithTheme(<SearchBar />);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText(/cargando\.\.\./i)).toBeInTheDocument();
  });

  test("cuando hay error, muestra el mensaje", () => {
    mockState = { search: { loading: false, error: "Falló la API" } };

    renderWithTheme(<SearchBar />);

    expect(screen.getByText(/error:\s*falló la api/i)).toBeInTheDocument();
  });
});
