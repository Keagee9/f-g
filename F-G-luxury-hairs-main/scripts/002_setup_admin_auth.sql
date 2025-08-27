-- Enable Row Level Security on all tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Create policies that allow authenticated users to perform all operations
-- (You can make these more restrictive based on user roles if needed)

-- Services policies
CREATE POLICY "Allow authenticated users to view services" ON services
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to insert services" ON services
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update services" ON services
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete services" ON services
  FOR DELETE USING (auth.role() = 'authenticated');

-- Testimonials policies
CREATE POLICY "Allow authenticated users to view testimonials" ON testimonials
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to insert testimonials" ON testimonials
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update testimonials" ON testimonials
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete testimonials" ON testimonials
  FOR DELETE USING (auth.role() = 'authenticated');

-- Gallery images policies
CREATE POLICY "Allow authenticated users to view gallery images" ON gallery_images
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to insert gallery images" ON gallery_images
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update gallery images" ON gallery_images
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete gallery images" ON gallery_images
  FOR DELETE USING (auth.role() = 'authenticated');

-- Site settings policies
CREATE POLICY "Allow authenticated users to view site settings" ON site_settings
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update site settings" ON site_settings
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Allow public access to view services, testimonials, and gallery for the main website
CREATE POLICY "Allow public to view services" ON services
  FOR SELECT USING (true);

CREATE POLICY "Allow public to view approved testimonials" ON testimonials
  FOR SELECT USING (approved = true);

CREATE POLICY "Allow public to view gallery images" ON gallery_images
  FOR SELECT USING (true);

CREATE POLICY "Allow public to view site settings" ON site_settings
  FOR SELECT USING (true);
