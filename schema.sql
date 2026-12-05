CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price NUMERIC(12, 2) NOT NULL,
  description TEXT,
  category VARCHAR(50) DEFAULT 'T-Shirt',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Data Awal (Sample Data)
INSERT INTO products (name, price, description, category) VALUES
('Explosion Heavyweight Tee - Black', 185000, 'Kaos katun combed 24s tebal dengan sablon grafis edisi spesial.', 'T-Shirt'),
('Acid Wash Boxy Fit Hoodie', 350000, 'Hoodie fleece washed vintage dengan detail bordir dada.', 'Hoodie'),
('Tactical Cargo Pants Olive', 275000, 'Celana kargo bahan ripstop multi-pocket tahan lama.', 'Pants');