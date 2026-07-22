-- Categorias del menu
CREATE TABLE categorias (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Platos del menu
CREATE TABLE platos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  categoria_id UUID REFERENCES categorias(id) ON DELETE SET NULL,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  imagen TEXT,
  disponible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Reservas
CREATE TABLE reservas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  telefono TEXT NOT NULL,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  comensales INTEGER NOT NULL,
  notas TEXT,
  estado TEXT DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'confirmada', 'cancelada')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Perfiles de usuarios admin
CREATE TABLE perfiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  rol TEXT DEFAULT 'admin' CHECK (rol IN ('admin')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE platos ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;
ALTER TABLE perfiles ENABLE ROW LEVEL SECURITY;

-- Policies publicas (lectura)
CREATE POLICY "Categorias publicas" ON categorias FOR SELECT USING (true);
CREATE POLICY "Platos publicos" ON platos FOR SELECT USING (true);
CREATE POLICY "Reservas insert public" ON reservas FOR INSERT WITH CHECK (true);

-- Policies admin (todo)
CREATE POLICY "Admin categorias" ON categorias FOR ALL USING (
  auth.uid() IN (SELECT id FROM perfiles WHERE rol = 'admin')
);
CREATE POLICY "Admin platos" ON platos FOR ALL USING (
  auth.uid() IN (SELECT id FROM perfiles WHERE rol = 'admin')
);
CREATE POLICY "Admin reservas" ON reservas FOR ALL USING (
  auth.uid() IN (SELECT id FROM perfiles WHERE rol = 'admin')
);

-- Trigger: crear perfil al registrarse
CREATE OR REPLACE FUNCTION crear_perfil()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO perfiles (id, email, rol)
  VALUES (NEW.id, NEW.email, 'admin');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION crear_perfil();

-- Datos de ejemplo
INSERT INTO categorias (nombre, descripcion, orden) VALUES
  ('Entradas', 'Para abrir el apetito', 1),
  ('Platos Fuertes', 'Nuestras especialidades', 2),
  ('Postres', 'El mejor final', 3),
  ('Bebidas', 'Refrescantes opciones', 4);

INSERT INTO platos (categoria_id, nombre, descripcion, precio, disponible) VALUES
  ((SELECT id FROM categorias WHERE nombre = 'Entradas'), 'Guacamole', 'Aguacate fresco con cilantro y limón', 120.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Entradas'), 'Queso Fundido', 'Queso derretido con chorizo', 140.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Platos Fuertes'), 'Mole Poblano', 'Pollo bañado en mole tradicional', 280.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Platos Fuertes'), 'Tacos al Pastor', 'Cerdo marinado con piña', 160.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Platos Fuertes'), 'Chiles en Nogada', 'Chiles rellenos con salsa de nuez', 320.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Postres'), 'Flan Napolitano', 'Flan cremoso con caramelo', 90.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Postres'), 'Churros', 'Churros con chocolate caliente', 80.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Bebidas'), 'Agua de Horchata', 'Agua fresca tradicional', 45.00, true),
  ((SELECT id FROM categorias WHERE nombre = 'Bebidas'), 'Margarita Clásica', 'Tequila, limón y sal', 120.00, true);
