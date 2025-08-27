-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  duration TEXT NOT NULL,
  image TEXT -- URL to the image
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE
);

-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  src TEXT NOT NULL, -- URL to the image
  alt TEXT NOT NULL
);

-- Create site_settings table (for dashboard settings)
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tagline TEXT,
  phone_number TEXT,
  location TEXT
);

-- Insert initial settings if table is empty
INSERT INTO site_settings (tagline, phone_number, location)
SELECT 'Transform Your Look with F&G Luxury Hairs Care', '(323) 471-8770', 'Los Angeles, CA'
WHERE NOT EXISTS (SELECT 1 FROM site_settings);
