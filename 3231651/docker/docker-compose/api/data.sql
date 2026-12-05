CREATE TABLE cafes (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  municipio TEXT NOT NULL,
  precio INTEGER NOT NULL
);

INSERT INTO cafes (nombre, municipio, precio) VALUES
  ('Castillo', 'Pijao', 38000),
  ('Caturra', 'Salento', 42000),
  ('Geisha', 'Génova', 95000);
