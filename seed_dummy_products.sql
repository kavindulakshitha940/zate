-- Insert 10 Dummy Products
-- Because vendor_id is not strictly NOT NULL in our schema, we can safely seed these without mapping to a specific user account.

INSERT INTO public.products (title, description, price, image_url, category, stock)
VALUES 
(
  'Apple iPhone 15 Pro Max',
  'The latest iPhone with A17 Pro chip, titanium design, and phenomenal camera arrays.',
  1199.99,
  'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2000&auto=format&fit=crop',
  'Electronics',
  40
),
(
  'Sony WH-1000XM5 Wireless Headphones',
  'Industry leading noise canceling headphones with unparalleled sound quality and comfort.',
  348.00,
  'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=2000&auto=format&fit=crop',
  'Audio',
  120
),
(
  'Dell XPS 15 Laptop',
  'Powerful notebook featuring a stunning OLED display, perfect for creators and developers.',
  1899.99,
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=2000&auto=format&fit=crop',
  'Computers',
  15
),
(
  'Ergonomic Executive Office Chair',
  'Premium mesh ergonomic chair designed for all-day comfort with adjustable lumbar support.',
  249.50,
  'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=2000&auto=format&fit=crop',
  'Furniture',
  60
),
(
  'Oculus Quest 3 Advanced VR Headset',
  'Dive into mixed reality with the most powerful consumer VR headset created to date.',
  499.00,
  'https://images.unsplash.com/photo-1622979135225-d2ba269d724c?q=80&w=2000&auto=format&fit=crop',
  'Gaming',
  200
),
(
  'Samsung 49" Odyssey G9 Gaming Monitor',
  'Curve your reality with this massive, incredibly wide 240Hz competitive monitor.',
  1399.00,
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=2000&auto=format&fit=crop',
  'Electronics',
  8
),
(
  'Dyson V15 Detect Cordless Vacuum',
  'The absolute best vacuum with laser illumination technology to reveal hidden microscopic dust.',
  749.99,
  'https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=2000&auto=format&fit=crop',
  'Home',
  30
),
(
  'Mechanical Keyboard with Silent Switches',
  'Minimalist 75% hot-swappable keyboard featuring deep RGB integration and smooth keycaps.',
  129.99,
  'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2000&auto=format&fit=crop',
  'Accessories',
  85
),
(
  'YETI Rambler 20 oz Tumbler',
  'Stainless steel, vacuum insulated tumbler that keeps your coffee hot all day.',
  35.00,
  'https://images.unsplash.com/photo-1581452140409-7d1a2fc37775?q=80&w=2000&auto=format&fit=crop',
  'Outdoors',
  500
),
(
  'Apple Watch Ultra 2',
  'The most rugged and capable Apple Watch. Designed for exploration, adventure, and endurance.',
  799.00,
  'https://images.unsplash.com/photo-1434493789847-2f02b3c1add8?q=80&w=2000&auto=format&fit=crop',
  'Wearables',
  45
);
