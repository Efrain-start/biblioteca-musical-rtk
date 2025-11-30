import { useState } from "react";
import { Form, Input, Btn } from "./SearchBarStyles";

export default function SearchBar({ onSearch, initialValue = "" }) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(value);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Escribe un artista..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Btn type="submit">Buscar</Btn>
    </Form>
  );
}
