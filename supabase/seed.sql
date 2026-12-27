-- Sample store for the demo: products, people, reviews, community, journal and jobs.
-- Safe to run again: rows that exist are left alone, and blank photo colours are filled in.
--
-- The people are invented. Their addresses end in .example, which can never receive mail,
-- and none of them has a password, so nobody can sign in as them. The README explains how
-- to give one a password for a demo. Photos are served by Unsplash.
--
-- Written as plain statements on purpose. The Supabase SQL Editor rejected a version whose
-- text had SQL keywords in front of ordinary words, so avoid that in the sample text.

-- Catalogue ---------------------------------------------------------------------

insert into public.categories (name, slug, sort_order) values
  ('Smartphones', 'smartphones', 1),
  ('Computers', 'computers', 2),
  ('Smart TVs', 'smart-tvs', 3),
  ('Wearables', 'wearables', 4),
  ('Audio', 'audio', 5),
  ('Cameras', 'cameras', 6),
  ('Gaming', 'gaming', 7),
  ('Smart Home', 'smart-home', 8),
  ('Accessories', 'accessories', 9),
  ('Software', 'software', 10)
on conflict do nothing;

update public.categories set
  sort_order = case slug
    when 'smartphones' then 1
    when 'computers' then 2
    when 'smart-tvs' then 3
    when 'wearables' then 4
    when 'audio' then 5
    when 'cameras' then 6
    when 'gaming' then 7
    when 'smart-home' then 8
    when 'accessories' then 9
    when 'software' then 10
    else sort_order end,
  image_url = case slug
    when 'smartphones' then 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=900&q=75&auto=format&fit=crop'
    when 'computers' then 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&q=75&auto=format&fit=crop'
    when 'smart-tvs' then 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=900&q=75&auto=format&fit=crop'
    when 'wearables' then 'https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=900&q=75&auto=format&fit=crop'
    when 'audio' then 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=900&q=75&auto=format&fit=crop'
    when 'cameras' then 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=900&q=75&auto=format&fit=crop'
    when 'gaming' then 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=900&q=75&auto=format&fit=crop'
    when 'smart-home' then 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=900&q=75&auto=format&fit=crop'
    when 'accessories' then 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=900&q=75&auto=format&fit=crop'
    when 'software' then 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=75&auto=format&fit=crop'
    end,
  tone = case slug
    when 'smartphones' then '#670602'
    when 'computers' then '#030404'
    when 'smart-tvs' then '#161f33'
    when 'wearables' then '#000000'
    when 'audio' then '#fea98b'
    when 'cameras' then '#86b8ca'
    when 'gaming' then '#8861b3'
    when 'smart-home' then '#b6b5b4'
    when 'accessories' then '#f2f3f4'
    when 'software' then '#4a4c52'
    end
where image_url is null;

insert into public.categories (name, slug, sort_order, image_url, tone) values
  ('Kitchen', 'kitchen', 11, 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=900&q=75&auto=format&fit=crop', '#ee6b38'),
  ('Furniture', 'furniture', 12, 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=900&q=75&auto=format&fit=crop', '#9c3518'),
  ('Travel', 'travel', 13, 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=900&q=75&auto=format&fit=crop', '#10283d'),
  ('Rides', 'rides', 14, 'https://images.unsplash.com/photo-1531565637446-32307b194362?w=900&q=75&auto=format&fit=crop', '#35444c'),
  ('Music', 'music', 15, 'https://images.unsplash.com/photo-1558098329-a11cff621064?w=900&q=75&auto=format&fit=crop', '#7780b0'),
  ('Fitness', 'fitness', 16, 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=900&q=75&auto=format&fit=crop', '#d8125e')
on conflict do nothing;

insert into public.products (
  slug, category_id, name, description, price, compare_at_price, stock, is_featured, images, features, specifications
) values
  ('wizphone-pro-x', (select id from public.categories where slug = 'smartphones'), 'WizPhone Pro X',
   'Our flagship phone. A bright 6.7-inch display, a triple camera that handles low light well, and a battery that comfortably lasts the day.',
   109990.00, 124990.00, 42, true,
   array['https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=900&q=75&auto=format&fit=crop',
         'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900&q=75&auto=format&fit=crop'],
   array['6.7-inch 120 Hz AMOLED display', '108 MP triple camera', 'Full-day 5000 mAh battery', 'Five years of updates'],
   '{"Display": "6.7-inch AMOLED, 120 Hz", "Memory": "12 GB", "Storage": "256 GB", "Camera": "108 MP + 12 MP + 12 MP", "Battery": "5000 mAh"}'),
  ('wizphone-lite', (select id from public.categories where slug = 'smartphones'), 'WizPhone Lite',
   'The essentials, done properly. A light phone with a sharp screen, a dependable camera and fast charging.',
   24990.00, null, 120, false,
   array['https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=900&q=75&auto=format&fit=crop'],
   array['6.1-inch display', '50 MP main camera', 'Charges to 60% in 30 minutes'],
   '{"Display": "6.1-inch OLED, 60 Hz", "Memory": "6 GB", "Storage": "128 GB", "Battery": "4200 mAh"}'),
  ('wizbook-air-14', (select id from public.categories where slug = 'computers'), 'WizBook Air 14',
   'A thin, quiet laptop for work and study. It wakes instantly and runs for a full working day on one charge.',
   89990.00, null, 35, true,
   array['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=75&auto=format&fit=crop'],
   array['14-inch 2.5K display', 'Fanless and silent', 'Up to 16 hours of battery life', 'Weighs 1.2 kg'],
   '{"Display": "14-inch, 2560 x 1600", "Memory": "16 GB", "Storage": "512 GB SSD", "Weight": "1.2 kg", "Ports": "2 x USB-C, 1 x USB-A"}'),
  ('wizpad-ultra', (select id from public.categories where slug = 'computers'), 'WizPad Ultra',
   'A large tablet with a pen for drawing, notes and films. Add a keyboard and it covers most of what a laptop does.',
   69990.00, 76990.00, 28, true,
   array['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900&q=75&auto=format&fit=crop'],
   array['12.4-inch display', 'Pen included', 'Four speakers'],
   '{"Display": "12.4-inch LCD, 120 Hz", "Memory": "8 GB", "Storage": "256 GB", "Battery": "10,000 mAh"}'),
  ('wiztv-ultra-65', (select id from public.categories where slug = 'smart-tvs'), 'WizTV Ultra 65',
   'A 65-inch 4K television with deep blacks and clear sound. Mounts flush to the wall with the bracket in the box.',
   149990.00, 184990.00, 14, true,
   array['https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=900&q=75&auto=format&fit=crop',
         'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&q=75&auto=format&fit=crop'],
   array['65-inch 4K OLED', 'Wall bracket included', 'Four HDMI ports', 'Voice remote'],
   '{"Screen size": "165 cm (65 inches)", "Resolution": "3840 x 2160", "Refresh rate": "120 Hz", "HDMI ports": "4"}'),
  ('wiztv-43', (select id from public.categories where slug = 'smart-tvs'), 'WizTV 43',
   'A compact 4K television for bedrooms and smaller living rooms, with the popular streaming apps built in.',
   31990.00, null, 60, false,
   array['https://images.unsplash.com/photo-1461151304267-38535e780c79?w=900&q=75&auto=format&fit=crop'],
   array['43-inch 4K display', 'Streaming apps built in', 'Three HDMI ports'],
   '{"Screen size": "109 cm (43 inches)", "Resolution": "3840 x 2160", "Refresh rate": "60 Hz", "HDMI ports": "3"}'),
  ('wizwatch-elite', (select id from public.categories where slug = 'wearables'), 'WizWatch Elite',
   'Tracks your heart rate, sleep and workouts, and shows calls and messages at a glance.',
   32990.00, null, 75, true,
   array['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=75&auto=format&fit=crop',
         'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&q=75&auto=format&fit=crop'],
   array['Heart rate and sleep tracking', 'Built-in GPS', 'Swim-proof to 50 m', 'Always-on display'],
   '{"Case": "44 mm aluminium", "Water resistance": "50 m", "Battery": "Up to 36 hours", "GPS": "Yes"}'),
  ('wizwatch-lite', (select id from public.categories where slug = 'wearables'), 'WizWatch Lite',
   'A slim everyday watch with step, sleep and heart rate tracking, and a battery that lasts a week.',
   8999.00, 10999.00, 8, false,
   array['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=75&auto=format&fit=crop'],
   array['Seven-day battery', 'Swappable straps', 'Step, sleep and heart rate tracking'],
   '{"Case": "40 mm", "Water resistance": "30 m", "Battery": "Up to 7 days"}'),
  ('wizsound-studio', (select id from public.categories where slug = 'audio'), 'WizSound Studio',
   'Over-ear wireless headphones with noise cancelling and soft cushions for long listening.',
   22990.00, 27990.00, 54, true,
   array['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=75&auto=format&fit=crop'],
   array['Active noise cancelling', 'Up to 40 hours of playback', 'Folds flat'],
   '{"Type": "Over-ear, wireless", "Battery": "Up to 40 hours", "Weight": "250 g", "Charging": "USB-C"}'),
  ('wizbuds-pro', (select id from public.categories where slug = 'audio'), 'WizBuds Pro',
   'Small wireless earbuds with a secure fit. The case holds three more full charges.',
   14990.00, null, 95, false,
   array['https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=900&q=75&auto=format&fit=crop'],
   array['Noise cancelling', 'Up to 24 hours with the case', 'Splash resistant'],
   '{"Type": "In-ear, wireless", "Battery": "6 hours, 24 with case", "Water resistance": "IPX4"}'),
  ('wizsound-wired', (select id from public.categories where slug = 'audio'), 'WizSound Wired',
   'Lightweight on-ear headphones with a cable. Nothing to charge and nothing to pair.',
   1999.00, null, 0, false,
   array['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=75&auto=format&fit=crop'],
   array['3.5 mm cable', 'Padded headband', 'Weighs 160 g'],
   '{"Type": "On-ear, wired", "Cable": "1.2 m, 3.5 mm", "Weight": "160 g"}'),
  ('wizhome-smart-lock', (select id from public.categories where slug = 'smart-home'), 'WizHome Smart Lock',
   'Lock and unlock your door with your phone, and share a temporary key with guests. Fits over your existing lock.',
   17990.00, null, 40, false,
   array['https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=75&auto=format&fit=crop'],
   array['Keeps your existing lock and keys', 'Share temporary keys', 'Locks itself when you leave'],
   '{"Power": "4 x AA batteries", "Connection": "Bluetooth and Wi-Fi", "Installation": "About 10 minutes"}'),
  ('wizkeys-wireless', (select id from public.categories where slug = 'accessories'), 'WizKeys Wireless Keyboard',
   'A low, quiet keyboard that pairs with three devices and switches between them with one key.',
   5999.00, null, 130, false,
   array['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&q=75&auto=format&fit=crop'],
   array['Pairs with three devices', 'Quiet keys', 'Three months on one charge'],
   '{"Layout": "Compact", "Connection": "Bluetooth", "Charging": "USB-C"}'),
  ('wizmouse', (select id from public.categories where slug = 'accessories'), 'WizMouse',
   'A comfortable wireless mouse that suits either hand.',
   1999.00, null, 210, false,
   array['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&q=75&auto=format&fit=crop'],
   array['Suits either hand', 'Silent click', 'One-year battery'],
   '{"Connection": "2.4 GHz receiver", "Power": "1 x AA battery", "Weight": "85 g"}'),
  ('wizos-desktop', (select id from public.categories where slug = 'software'), 'WizOS Desktop',
   'A fast, tidy operating system for your PC, with automatic backups and free updates.',
   8999.00, null, 999, false,
   array['https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=75&auto=format&fit=crop'],
   array['Automatic backups', 'Free updates', 'Use on up to two PCs'],
   '{"Licence": "Two devices", "Delivery": "Download", "Requires": "8 GB memory, 64 GB storage"}')
on conflict (slug) do nothing;

-- The newest arrivals, in the order the home page shows them.
insert into public.products (
  slug, category_id, name, description, price, compare_at_price, stock, is_featured, images, features, specifications, created_at
) values
  ('wizvision-vr', (select id from public.categories where slug = 'gaming'), 'WizVision VR',
   'Step inside. A light, cable-free headset with crisp optics and hand tracking.',
   37990.00, null, 20, true,
   array['https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=900&q=75&auto=format&fit=crop'],
   array['No cables', 'Hand tracking', 'Fits over glasses'],
   '{"Resolution":"2064 x 2208 per eye","Refresh rate":"120 Hz","Battery":"2.5 hours"}', now() - interval '1 hours'),
  ('wizkeys-colour', (select id from public.categories where slug = 'gaming'), 'WizKeys Colour',
   'A mechanical keyboard with keycaps worth showing off, and switches you can feel.',
   8999.00, null, 38, false,
   array['https://images.unsplash.com/photo-1595225476474-87563907a212?w=900&q=75&auto=format&fit=crop'],
   array['Double-shot keycaps', 'Linear switches', 'Aluminium plate'],
   '{"Keys":"87","Switches":"Linear","Connection":"USB-C"}', now() - interval '2 hours'),
  ('wizfly-explorer', (select id from public.categories where slug = 'cameras'), 'WizFly Explorer',
   'Steady 4K footage in real wind, with sensors on every side so it does not find the trees first.',
   74990.00, null, 11, true,
   array['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=75&auto=format&fit=crop'],
   array['4K camera on a gimbal', 'Obstacle sensors', '34 minutes of flight'],
   '{"Camera":"4K, 60 fps","Flight":"34 minutes","Range":"8 km","Weight":"895 g"}', now() - interval '3 hours'),
  ('wizplay-controller', (select id from public.categories where slug = 'gaming'), 'WizPlay Controller',
   'Textured grips, precise sticks and forty hours between charges. Works with PC, phone and TV.',
   4999.00, null, 120, true,
   array['https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=900&q=75&auto=format&fit=crop'],
   array['40-hour battery', 'Works with PC, phone and TV', 'Mappable back buttons'],
   '{"Connection":"Bluetooth and USB-C","Battery":"40 hours","Weight":"265 g"}', now() - interval '4 hours'),
  ('wizphone-edge', (select id from public.categories where slug = 'smartphones'), 'WizPhone Edge',
   'A display that runs right to the rim, tuned for film and games, with stereo speakers that fill a room.',
   79990.00, null, 31, true,
   array['https://images.unsplash.com/photo-1567581935884-3349723552ca?w=900&q=75&auto=format&fit=crop'],
   array['Edge-to-edge 6.8-inch display', 'Stereo speakers', 'Charges in 40 minutes'],
   '{"Display":"6.8-inch OLED, 144 Hz","Memory":"12 GB","Storage":"256 GB","Battery":"5200 mAh"}', now() - interval '5 hours'),
  ('wizpack-leather', (select id from public.categories where slug = 'accessories'), 'WizPack Leather',
   'Full-grain leather that looks better every year, with room for a tablet and a day out.',
   12990.00, 15990.00, 13, false,
   array['https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=900&q=75&auto=format&fit=crop'],
   array['Full-grain leather', 'Fits 13-inch laptops', 'Brass hardware'],
   '{"Volume":"12 l","Weight":"1.1 kg","Laptop":"Up to 13 inches"}', now() - interval '6 hours'),
  ('wizlens-35', (select id from public.categories where slug = 'cameras'), 'WizLens 35',
   'A bright 35 mm lens for people, streets and low light.',
   35990.00, null, 19, false,
   array['https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=900&q=75&auto=format&fit=crop'],
   array['Bright f/1.4 aperture', 'Silent focus', 'Weather sealed'],
   '{"Focal":"35 mm","Aperture":"f/1.4","Weight":"590 g"}', now() - interval '7 hours'),
  ('wizsound-pop', (select id from public.categories where slug = 'audio'), 'WizSound Pop',
   'Big, bright headphones that refuse to blend in. Swap the cushions to change the mood.',
   11990.00, 14990.00, 44, true,
   array['https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=900&q=75&auto=format&fit=crop'],
   array['Swappable cushions', '28 hours of playback', 'Two-device pairing'],
   '{"Type":"Over-ear, wireless","Battery":"28 hours","Colours":"4"}', now() - interval '8 hours'),
  ('wiztv-glow-55', (select id from public.categories where slug = 'smart-tvs'), 'WizTV Glow 55',
   'Lights the wall behind it to match the picture, so films feel bigger than the frame.',
   84990.00, 99990.00, 21, true,
   array['https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=900&q=75&auto=format&fit=crop'],
   array['55-inch 4K OLED', 'Matching wall light', 'Built-in soundbar'],
   '{"Screen size":"140 cm (55 inches)","Resolution":"3840 x 2160","Refresh rate":"120 Hz"}', now() - interval '9 hours'),
  ('wizpad-sketch', (select id from public.categories where slug = 'computers'), 'WizPad Sketch',
   'A matte tablet with the drag of real paper. The pen sticks to the side and is always charged.',
   44990.00, null, 37, false,
   array['https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=900&q=75&auto=format&fit=crop'],
   array['Paper-feel display', 'Pen included', '10-inch, 420 g'],
   '{"Display":"10.3-inch, matte","Memory":"6 GB","Storage":"128 GB","Weight":"420 g"}', now() - interval '10 hours'),
  ('wizphone-air', (select id from public.categories where slug = 'smartphones'), 'WizPhone Air',
   'All the screen, half the weight. A slim aluminium phone that disappears in a pocket and lasts until bedtime.',
   64990.00, 74990.00, 64, false,
   array['https://images.unsplash.com/photo-1580910051074-3eb694886505?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 158 g', '6.3-inch OLED display', 'Wireless charging'],
   '{"Display":"6.3-inch OLED, 120 Hz","Memory":"8 GB","Storage":"256 GB","Weight":"158 g"}', now() - interval '11 hours'),
  ('wizphone-vision', (select id from public.categories where slug = 'smartphones'), 'WizPhone Vision',
   'Built around its camera. Three lenses, a sensor that sees in the dark, and one tap to share.',
   94990.00, null, 22, false,
   array['https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=900&q=75&auto=format&fit=crop'],
   array['Three lenses, 0.5x to 5x', 'Night mode', '4K video at 120 frames'],
   '{"Camera":"50 MP + 48 MP + 12 MP","Display":"6.5-inch OLED","Storage":"512 GB","Video":"4K, 120 fps"}', now() - interval '12 hours'),
  ('wizbook-pro-16', (select id from public.categories where slug = 'computers'), 'WizBook Pro 16',
   'The one for heavy work. Sixteen inches of accurate colour, a cool-running chassis and memory to spare.',
   159990.00, 179990.00, 17, true,
   array['https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&q=75&auto=format&fit=crop',
         'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=900&q=75&auto=format&fit=crop'],
   array['16-inch 3K display', '32 GB memory', 'Up to 18 hours of battery life', 'Stays cool under load'],
   '{"Display":"16-inch, 3072 x 1920","Memory":"32 GB","Storage":"1 TB SSD","Weight":"1.9 kg"}', now() - interval '13 hours'),
  ('wizone-desktop', (select id from public.categories where slug = 'computers'), 'WizOne',
   'A complete computer behind one clean 27-inch display. One cable, no tower, no clutter.',
   124990.00, null, 12, false,
   array['https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=900&q=75&auto=format&fit=crop'],
   array['27-inch 5K display', 'One power cable', 'Keyboard and mouse included'],
   '{"Display":"27-inch, 5120 x 2880","Memory":"16 GB","Storage":"512 GB SSD","Ports":"4 x USB-C"}', now() - interval '14 hours'),
  ('wizview-27', (select id from public.categories where slug = 'computers'), 'WizView 27',
   'A sharp, colour-true monitor on a slim metal stand, with a single cable for picture and power.',
   27990.00, null, 48, false,
   array['https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=900&q=75&auto=format&fit=crop'],
   array['27-inch 4K panel', 'One USB-C cable', 'Height adjustable'],
   '{"Size":"69 cm (27 inches)","Resolution":"3840 x 2160","Ports":"1 x USB-C, 2 x HDMI"}', now() - interval '15 hours'),
  ('wizview-ultrawide', (select id from public.categories where slug = 'computers'), 'WizView Ultrawide 34',
   'Room for three windows side by side. A gentle curve keeps the corners comfortable.',
   49990.00, 58990.00, 19, false,
   array['https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=900&q=75&auto=format&fit=crop'],
   array['34-inch curved panel', 'Split-screen shortcuts', 'Ambient back light'],
   '{"Size":"86 cm (34 inches)","Resolution":"3440 x 1440","Refresh rate":"144 Hz"}', now() - interval '16 hours'),
  ('wiztv-slim-50', (select id from public.categories where slug = 'smart-tvs'), 'WizTV Slim 50',
   'Under three centimetres deep, on feet that suit almost any cabinet.',
   52990.00, null, 33, false,
   array['https://images.unsplash.com/photo-1552975084-6e027cd345c2?w=900&q=75&auto=format&fit=crop'],
   array['50-inch 4K display', '28 mm deep', 'Voice remote'],
   '{"Screen size":"127 cm (50 inches)","Resolution":"3840 x 2160","Depth":"28 mm"}', now() - interval '17 hours'),
  ('wizband', (select id from public.categories where slug = 'wearables'), 'WizBand',
   'The whole day on your wrist for the price of a good dinner out. Steps, sleep, heart rate, two weeks per charge.',
   3999.00, null, 140, false,
   array['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=900&q=75&auto=format&fit=crop'],
   array['14-day battery', 'Swim-proof', 'Sleep tracking'],
   '{"Weight":"24 g","Battery":"14 days","Water resistance":"50 m"}', now() - interval '18 hours'),
  ('wizwatch-classic', (select id from public.categories where slug = 'wearables'), 'WizWatch Classic',
   'A round steel watch that happens to be smart. Glance for the time, press for everything else.',
   27990.00, 31990.00, 26, false,
   array['https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=900&q=75&auto=format&fit=crop'],
   array['Stainless steel case', 'Always-on display', 'Contactless payments'],
   '{"Case":"42 mm steel","Battery":"Up to 4 days","Water resistance":"50 m"}', now() - interval '19 hours'),
  ('wizwatch-sport', (select id from public.categories where slug = 'wearables'), 'WizWatch Sport',
   'Light, breathable and built for sweat, with coaching for runs, rides and lengths of the pool.',
   20990.00, null, 58, false,
   array['https://images.unsplash.com/photo-1544117519-31a4b719223d?w=900&q=75&auto=format&fit=crop'],
   array['Breathable strap', 'Built-in GPS', 'Workout coaching'],
   '{"Case":"41 mm aluminium","Battery":"Up to 48 hours","GPS":"Yes"}', now() - interval '20 hours'),
  ('wizsound-air', (select id from public.categories where slug = 'audio'), 'WizSound Air',
   'Noise cancelling without the pressure. Soft, light and good for a whole flight.',
   15990.00, null, 72, true,
   array['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&q=75&auto=format&fit=crop'],
   array['Active noise cancelling', '35 hours of playback', 'Weighs 230 g'],
   '{"Type":"Over-ear, wireless","Battery":"35 hours","Weight":"230 g"}', now() - interval '21 hours'),
  ('wizsound-heritage', (select id from public.categories where slug = 'audio'), 'WizSound Heritage',
   'Stitched leather, brushed metal and a warm sound that suits old records and new ones.',
   18990.00, null, 25, false,
   array['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&q=75&auto=format&fit=crop'],
   array['Leather cushions', 'Warm tuning', 'Wired or wireless'],
   '{"Type":"Over-ear, wireless and wired","Battery":"30 hours","Weight":"280 g"}', now() - interval '22 hours'),
  ('wizsound-reference', (select id from public.categories where slug = 'audio'), 'WizSound Reference',
   'Wired, honest and precise. For anyone who wants to hear exactly what was recorded.',
   12990.00, null, 18, false,
   array['https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900&q=75&auto=format&fit=crop'],
   array['Aluminium housings', 'Detachable cable', 'Neutral tuning'],
   '{"Type":"On-ear, wired","Cable":"1.5 m, 3.5 mm","Weight":"210 g"}', now() - interval '23 hours'),
  ('wizsound-shelf', (select id from public.categories where slug = 'audio'), 'WizSound Shelf',
   'A pair of compact speakers with a big, clear stage. Stream to them or plug in a turntable.',
   29990.00, null, 15, false,
   array['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900&q=75&auto=format&fit=crop'],
   array['Sold as a pair', 'Bluetooth and line in', 'Wood cabinets'],
   '{"Power":"2 x 40 W","Inputs":"Bluetooth, RCA, optical","Height":"24 cm"}', now() - interval '24 hours'),
  ('wizmic-studio', (select id from public.categories where slug = 'audio'), 'WizMic Studio',
   'A broadcast microphone on a sprung arm. Sounds close and rich, and ignores the room.',
   15990.00, null, 29, false,
   array['https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900&q=75&auto=format&fit=crop'],
   array['Rejects room noise', 'Sprung desk arm', 'Plugs in over USB'],
   '{"Type":"Dynamic, cardioid","Connection":"USB-C","Arm":"Included"}', now() - interval '25 hours'),
  ('wizhome-speaker', (select id from public.categories where slug = 'smart-home'), 'WizHome Speaker',
   'Ask it for music, timers or the weather. Woven fabric, room-filling sound, one button to mute the mic.',
   7999.00, 9999.00, 85, false,
   array['https://images.unsplash.com/photo-1543512214-318c7553f230?w=900&q=75&auto=format&fit=crop'],
   array['Voice control', 'Mute button for the mic', 'Pairs in stereo'],
   '{"Height":"15 cm","Connection":"Wi-Fi and Bluetooth","Power":"Mains"}', now() - interval '26 hours'),
  ('wizhome-thermostat', (select id from public.categories where slug = 'smart-home'), 'WizHome Thermostat',
   'Learns when you are home and runs the AC for those hours. Turn the ring, or use the app.',
   14990.00, null, 34, false,
   array['https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=900&q=75&auto=format&fit=crop'],
   array['Learns your routine', 'App and dial control', 'Monthly energy report'],
   '{"Works with":"Split and window ACs","Display":"2-inch round","Installation":"About 30 minutes"}', now() - interval '27 hours'),
  ('wizhome-vacuum', (select id from public.categories where slug = 'smart-home'), 'WizHome Vacuum',
   'Maps your home, cleans it while you are out, and parks itself when it is done.',
   31990.00, 37990.00, 23, true,
   array['https://images.unsplash.com/photo-1603618090561-412154b4bd1b?w=900&q=75&auto=format&fit=crop'],
   array['Maps every room', 'Two hours per charge', 'Quiet enough for calls'],
   '{"Battery":"120 minutes","Bin":"0.5 l","Noise":"58 dB"}', now() - interval '28 hours'),
  ('wizhome-lamp', (select id from public.categories where slug = 'smart-home'), 'WizHome Desk Lamp',
   'A sprung steel lamp with light that shifts through the day, bright at noon and soft by evening.',
   4999.00, null, 66, false,
   array['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=75&auto=format&fit=crop'],
   array['Follows the daylight', 'Dim with a tap', 'Steel arm'],
   '{"Height":"48 cm","Light":"800 lm","Connection":"Wi-Fi"}', now() - interval '29 hours'),
  ('wizhome-pendant', (select id from public.categories where slug = 'smart-home'), 'WizHome Pendant',
   'A classic metal shade with a smart bulb inside. Set scenes, or use the wall switch as normal.',
   6499.00, null, 41, false,
   array['https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=900&q=75&auto=format&fit=crop'],
   array['Works with wall switches', 'Smart bulb included', 'Metal shade'],
   '{"Diameter":"30 cm","Light":"1000 lm","Cable":"1.5 m, adjustable"}', now() - interval '30 hours'),
  ('wizhome-starter', (select id from public.categories where slug = 'smart-home'), 'WizHome Starter Set',
   'A speaker, a camera and a hub that already know each other. Plug in and you are done.',
   19990.00, 24990.00, 16, false,
   array['https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=900&q=75&auto=format&fit=crop'],
   array['Three devices, paired', 'Privacy shutter', 'No subscription'],
   '{"Includes":"Speaker, camera, hub","Camera":"2K, wide angle","Connection":"Wi-Fi"}', now() - interval '31 hours'),
  ('wiznet-router', (select id from public.categories where slug = 'smart-home'), 'WizNet Router',
   'Strong Wi-Fi in every corner, and a guest network you can share with a code.',
   10990.00, null, 52, false,
   array['https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=900&q=75&auto=format&fit=crop'],
   array['Covers 2,000 sq ft', 'Guest network by code', 'Parental controls'],
   '{"Standard":"Wi-Fi 6","Speed":"Up to 3 Gbps","Ports":"4 x Ethernet"}', now() - interval '32 hours'),
  ('wizkeys-mechanical', (select id from public.categories where slug = 'accessories'), 'WizKeys Mechanical',
   'Crisp switches, a compact layout and a heavy base that stays put.',
   10990.00, null, 47, false,
   array['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&q=75&auto=format&fit=crop'],
   array['Hot-swap switches', 'Compact 84-key layout', 'Bluetooth and USB-C'],
   '{"Keys":"84","Switches":"Tactile","Battery":"4000 mAh"}', now() - interval '33 hours'),
  ('wizkeys-full', (select id from public.categories where slug = 'accessories'), 'WizKeys Full Size',
   'Every key where you expect it, in a slim white frame that wipes clean.',
   2999.00, null, 110, false,
   array['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=900&q=75&auto=format&fit=crop'],
   array['Number pad', 'Quiet keys', 'Spill resistant'],
   '{"Layout":"Full size","Connection":"USB","Weight":"480 g"}', now() - interval '34 hours'),
  ('wizcharge-65', (select id from public.categories where slug = 'accessories'), 'WizCharge 65W',
   'One small charger for a laptop, a phone and headphones.',
   2999.00, null, 190, false,
   array['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&q=75&auto=format&fit=crop'],
   array['Charges laptops', 'Folds flat', 'Two-metre cable'],
   '{"Power":"65 W","Ports":"1 x USB-C","Cable":"2 m"}', now() - interval '35 hours'),
  ('wizpack-daily', (select id from public.categories where slug = 'accessories'), 'WizPack Daily',
   'A weatherproof backpack with a padded laptop sleeve and a pocket for everything else.',
   4999.00, null, 54, false,
   array['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=75&auto=format&fit=crop'],
   array['Fits 16-inch laptops', 'Weatherproof', '18 litres'],
   '{"Volume":"18 l","Weight":"780 g","Laptop":"Up to 16 inches"}', now() - interval '36 hours'),
  ('wizrig-tower', (select id from public.categories where slug = 'gaming'), 'WizRig Tower',
   'A glass-sided gaming PC that runs cool and looks alive. Plug in and play at full settings.',
   169990.00, null, 9, true,
   array['https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&q=75&auto=format&fit=crop'],
   array['Liquid cooled', 'Seven quiet fans', 'Two-year warranty'],
   '{"Graphics":"16 GB","Memory":"32 GB","Storage":"2 TB SSD","Cooling":"Liquid"}', now() - interval '37 hours'),
  ('wizbook-storm', (select id from public.categories where slug = 'gaming'), 'WizBook Storm',
   'A gaming laptop with a keyboard you can paint in light and a display that keeps up.',
   144990.00, 159990.00, 14, false,
   array['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900&q=75&auto=format&fit=crop'],
   array['240 Hz display', 'Per-key lighting', 'Fast charging'],
   '{"Display":"16-inch, 240 Hz","Graphics":"8 GB","Memory":"16 GB","Storage":"1 TB SSD"}', now() - interval '38 hours'),
  ('wizmouse-pro', (select id from public.categories where slug = 'gaming'), 'WizMouse Pro',
   'Sixty grams of precision. No holes, no cable, no lag.',
   6999.00, 8999.00, 63, false,
   array['https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 60 g', '70-hour battery', 'Swappable grips'],
   '{"Sensor":"26,000 dpi","Weight":"60 g","Battery":"70 hours"}', now() - interval '39 hours'),
  ('wizfly-mini', (select id from public.categories where slug = 'cameras'), 'WizFly Mini',
   'A folding drone that fits a jacket pocket and follows you on its own.',
   41990.00, 47990.00, 27, false,
   array['https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=900&q=75&auto=format&fit=crop'],
   array['Folds to pocket size', 'Follow mode', 'Under 250 g'],
   '{"Camera":"4K, 30 fps","Flight":"30 minutes","Weight":"249 g"}', now() - interval '40 hours')
on conflict (slug) do nothing;

-- Newer still. These are the first thing the home page shows under "Just in".
insert into public.products (
  slug, category_id, name, description, price, compare_at_price, stock, is_featured, tone, images, features, specifications, created_at
) values
  ('wizbeam', (select id from public.categories where slug = 'smart-tvs'), 'WizBeam',
   'A projector that makes a 120-inch screen of any pale wall. It squares up the picture by itself.',
   58990.00, 66990.00, 16, true, '#130405',
   array['https://images.unsplash.com/photo-1535016120720-40c646be5580?w=900&q=75&auto=format&fit=crop'],
   array['Up to 120 inches', 'Squares and focuses itself', 'Speakers built in'],
   '{"Picture":"1920 x 1080","Brightness":"900 lm","Screen size":"102 to 305 cm (40 to 120 inches)","Weight":"2.1 kg"}', now() - interval '1 minutes'),
  ('wizbuds-neon', (select id from public.categories where slug = 'audio'), 'WizBuds Neon',
   'Loud colours, clear sound. The case glows softly when you open it, so you can find it in a bag.',
   8999.00, null, 88, false, '#040303',
   array['https://images.unsplash.com/photo-1610438235354-a6ae5528385c?w=900&q=75&auto=format&fit=crop'],
   array['Case glows on opening', 'Up to 28 hours with the case', 'Splash resistant'],
   '{"Type":"In-ear, wireless","Battery":"7 hours, 28 with case","Water resistance":"IPX4"}', now() - interval '2 minutes'),
  ('wizsound-candy', (select id from public.categories where slug = 'audio'), 'WizSound Candy',
   'Light wired headphones in the softest pink we could find. Nothing to charge, nothing to pair.',
   2499.00, 2999.00, 96, false, '#bddfda',
   array['https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 140 g', 'Tangle-free cable', 'Folds flat'],
   '{"Type":"On-ear, wired","Cable":"1.2 m, 3.5 mm","Weight":"140 g"}', now() - interval '3 minutes'),
  ('wizbook-studio-14', (select id from public.categories where slug = 'computers'), 'WizBook Studio 14',
   'Made for editing in the dark. A display that shows every shade, and keys that light up just enough.',
   129990.00, 142990.00, 15, true, '#020004',
   array['https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=900&q=75&auto=format&fit=crop'],
   array['14-inch OLED display', '24 GB memory', 'Keys dim with the room'],
   '{"Display":"14-inch OLED, 2880 x 1800","Memory":"24 GB","Storage":"1 TB SSD","Weight":"1.4 kg"}', now() - interval '4 minutes'),
  ('wizphone-colour', (select id from public.categories where slug = 'smartphones'), 'WizPhone Colour',
   'A phone that does not come in black. Two cheerful finishes, two days of battery, one easy price.',
   19990.00, null, 140, false, '#788c92',
   array['https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?w=900&q=75&auto=format&fit=crop'],
   array['Two-day battery', 'Lemon or ice blue', 'Fast charger in the box'],
   '{"Display":"6.5-inch LCD, 90 Hz","Memory":"6 GB","Storage":"128 GB","Battery":"5500 mAh"}', now() - interval '5 minutes'),
  ('wizfly-swift', (select id from public.categories where slug = 'cameras'), 'WizFly Swift',
   'Quick, nimble and happy in tight spaces. Sport mode for you, slow mode for the shot.',
   56990.00, null, 18, false, '#497860',
   array['https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=900&q=75&auto=format&fit=crop'],
   array['Up to 68 km/h', '4K camera', 'Returns home by itself'],
   '{"Camera":"4K, 60 fps","Flight":"27 minutes","Range":"5 km","Weight":"430 g"}', now() - interval '6 minutes'),
  ('wizkeys-slim', (select id from public.categories where slug = 'accessories'), 'WizKeys Slim',
   'As thin as a pencil and just as easy to carry. Pairs with a laptop, a tablet or a TV.',
   4499.00, null, 84, false, '#e2dac2',
   array['https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=900&q=75&auto=format&fit=crop'],
   array['6 mm thin', 'Two months per charge', 'Works with tablets and TVs'],
   '{"Layout":"Compact","Connection":"Bluetooth","Weight":"290 g"}', now() - interval '7 minutes'),
  ('wizhome-halo', (select id from public.categories where slug = 'smart-home'), 'WizHome Halo',
   'A wide, soft pendant for over a dining table. It dims as dinner goes on.',
   8990.00, null, 37, true, '#216771',
   array['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=75&auto=format&fit=crop'],
   array['Dims on a schedule', 'Works with wall switches', 'Matte metal shade'],
   '{"Diameter":"42 cm","Light":"1400 lm","Cable":"2 m, adjustable"}', now() - interval '8 minutes'),
  ('wizbuds-night', (select id from public.categories where slug = 'audio'), 'WizBuds Night',
   'Small, soft and quiet enough to fall asleep in. They fade the sound out once you do.',
   6499.00, 7999.00, 73, true, '#d70547',
   array['https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=900&q=75&auto=format&fit=crop'],
   array['Fade out as you sleep', 'Rain and fan sounds built in', 'Soft tips'],
   '{"Type":"In-ear, wireless","Battery":"9 hours, 27 with case","Weight":"3.9 g each"}', now() - interval '9 minutes'),
  ('wizplay-retro', (select id from public.categories where slug = 'gaming'), 'WizPlay Retro',
   'Two hundred small games, chunky buttons and a glow that belongs in 1986. Works with any TV.',
   7999.00, null, 46, false, '#2c152f',
   array['https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&q=75&auto=format&fit=crop'],
   array['200 games built in', 'Two controllers included', 'One cable to the TV'],
   '{"Output":"HDMI, 1080p","Controllers":"2, wired","Storage":"16 GB"}', now() - interval '10 minutes'),
  ('wizvision-lite', (select id from public.categories where slug = 'gaming'), 'WizVision Lite',
   'Virtual reality, the easy way. Put it on, look around, and you are somewhere else.',
   24990.00, 28990.00, 31, false, '#f0eff1',
   array['https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=900&q=75&auto=format&fit=crop'],
   array['No computer needed', 'Fits over glasses', 'Two controllers included'],
   '{"Resolution":"1832 x 1920 per eye","Refresh rate":"90 Hz","Battery":"2 hours"}', now() - interval '11 minutes'),
  ('wizkeys-glow', (select id from public.categories where slug = 'gaming'), 'WizKeys Glow',
   'Clear blue light under every key, and switches quick enough for the games you are losing at.',
   6499.00, null, 58, false, '#010204',
   array['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=900&q=75&auto=format&fit=crop'],
   array['Per-key lighting', 'Quick linear switches', 'Detachable cable'],
   '{"Keys":"104","Switches":"Linear","Connection":"USB-C"}', now() - interval '12 minutes'),
  ('wizmouse-feather', (select id from public.categories where slug = 'gaming'), 'WizMouse Feather',
   'A honeycomb shell keeps it light and your palm cool. One thin line of light, no more.',
   4499.00, 5499.00, 67, false, '#797a79',
   array['https://images.unsplash.com/photo-1613141411244-0e4ac259d217?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 65 g', 'Honeycomb shell', 'Six buttons'],
   '{"Sensor":"16,000 dpi","Weight":"65 g","Connection":"USB cable"}', now() - interval '13 minutes'),
  ('wizrig-graphics', (select id from public.categories where slug = 'gaming'), 'WizRig Graphics',
   'A graphics card for people who build their own. Two quiet fans and room to grow.',
   64990.00, null, 12, false, '#262e35',
   array['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=900&q=75&auto=format&fit=crop'],
   array['12 GB of memory', 'Two quiet fans', 'Three displays at once'],
   '{"Memory":"12 GB","Power":"220 W","Length":"26 cm","Ports":"3 x DisplayPort, 1 x HDMI"}', now() - interval '14 minutes'),
  ('wizphone-mini', (select id from public.categories where slug = 'smartphones'), 'WizPhone Mini',
   'A flagship that fits one hand. Everything the big ones do, in a size your pocket remembers.',
   54990.00, null, 39, false, '#1c1c1a',
   array['https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=900&q=75&auto=format&fit=crop'],
   array['5.4-inch OLED display', 'Fits one hand', 'Wireless charging'],
   '{"Display":"5.4-inch OLED, 120 Hz","Memory":"8 GB","Storage":"128 GB","Weight":"139 g"}', now() - interval '15 minutes'),
  ('wizbook-go-13', (select id from public.categories where slug = 'computers'), 'WizBook Go 13',
   'A light first laptop for college, travel and the kitchen table. It is ready before you have sat down.',
   54990.00, 59990.00, 44, false, '#111518',
   array['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 1.1 kg', 'Up to 14 hours of battery life', 'Wakes in a second'],
   '{"Display":"13-inch, 1920 x 1200","Memory":"8 GB","Storage":"256 GB SSD","Weight":"1.1 kg"}', now() - interval '16 minutes'),
  ('wizpad-go', (select id from public.categories where slug = 'computers'), 'WizPad Go',
   'A bright 11-inch tablet for films, notes and small hands. Thin borders, all picture.',
   32990.00, null, 52, false, '#d3d5dd',
   array['https://images.unsplash.com/photo-1542751110-97427bbecf20?w=900&q=75&auto=format&fit=crop'],
   array['11-inch display', 'Works with the WizPad pen', 'Kids mode'],
   '{"Display":"11-inch LCD, 90 Hz","Memory":"6 GB","Storage":"128 GB","Weight":"460 g"}', now() - interval '17 minutes'),
  ('wizview-24', (select id from public.categories where slug = 'computers'), 'WizView 24',
   'A tidy everyday monitor with a matte finish that ignores the window behind you.',
   13990.00, null, 76, false, '#323134',
   array['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=900&q=75&auto=format&fit=crop'],
   array['Matte display', 'Tilts and turns', 'Wall mountable'],
   '{"Size":"61 cm (24 inches)","Resolution":"1920 x 1080","Ports":"1 x HDMI, 1 x DisplayPort"}', now() - interval '18 minutes'),
  ('wizsound-quiet', (select id from public.categories where slug = 'audio'), 'WizSound Quiet',
   'Our best noise cancelling in our plainest design. Put them on and the fan, the traffic and the family fade.',
   19990.00, 24990.00, 41, false, '#a68a7d',
   array['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=900&q=75&auto=format&fit=crop'],
   array['Strongest noise cancelling we make', '38 hours of playback', 'Pauses when you speak'],
   '{"Type":"Over-ear, wireless","Battery":"38 hours","Weight":"254 g"}', now() - interval '19 minutes'),
  ('wizbuds-wired', (select id from public.categories where slug = 'audio'), 'WizBuds Wired',
   'The spare pair that never runs flat. Keep one in every bag you own.',
   999.00, null, 260, false, '#ebebeb',
   array['https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=900&q=75&auto=format&fit=crop'],
   array['Never needs charging', 'Inline mic and button', 'USB-C or 3.5 mm'],
   '{"Type":"In-ear, wired","Cable":"1.2 m","Weight":"14 g"}', now() - interval '20 minutes'),
  ('wizcam-retro', (select id from public.categories where slug = 'cameras'), 'WizCam Retro',
   'Real dials, a real shutter sound and a very modern sensor. Slows you down in the right way.',
   84990.00, null, 10, false, '#d3d3d4',
   array['https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=900&q=75&auto=format&fit=crop'],
   array['Dials for everything', '26 MP sensor', 'Film looks built in'],
   '{"Sensor":"26 MP","Lens":"23 mm, f/2","Weight":"478 g"}', now() - interval '21 minutes'),
  ('wizlens-85', (select id from public.categories where slug = 'cameras'), 'WizLens 85',
   'The portrait lens. Eyes sharp, everything behind them soft.',
   48990.00, null, 14, false, '#11151d',
   array['https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?w=900&q=75&auto=format&fit=crop'],
   array['Bright f/1.8 aperture', 'Quick, silent focus', 'Weather sealed'],
   '{"Focal":"85 mm","Aperture":"f/1.8","Weight":"410 g"}', now() - interval '22 minutes'),
  ('wizhome-mini', (select id from public.categories where slug = 'smart-home'), 'WizHome Mini',
   'A small speaker for a small room. Timers, news, music and a very patient listener.',
   3999.00, null, 130, false, '#d0d2d7',
   array['https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=900&q=75&auto=format&fit=crop'],
   array['Voice control', 'Mute switch for the mic', 'Hangs on a nail'],
   '{"Diameter":"10 cm","Connection":"Wi-Fi and Bluetooth","Power":"Mains"}', now() - interval '23 minutes'),
  ('wizband-pro', (select id from public.categories where slug = 'wearables'), 'WizBand Pro',
   'A brighter band with GPS of its own, so your phone can stay at home.',
   6499.00, 7499.00, 92, false, '#504472',
   array['https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=900&q=75&auto=format&fit=crop'],
   array['Built-in GPS', 'Ten-day battery', 'Blood oxygen readings'],
   '{"Weight":"29 g","Battery":"10 days","Water resistance":"50 m"}', now() - interval '24 minutes'),
  ('wizwatch-heritage', (select id from public.categories where slug = 'wearables'), 'WizWatch Heritage',
   'A classic dial on a hand-stitched leather strap. Old-fashioned at first glance.',
   36990.00, null, 17, false, '#efe9e9',
   array['https://images.unsplash.com/photo-1461141346587-763ab02bced9?w=900&q=75&auto=format&fit=crop'],
   array['Hand-stitched strap', 'Classic watch faces', 'Quick-change straps'],
   '{"Case":"44 mm steel","Strap":"Full-grain leather","Battery":"Up to 36 hours"}', now() - interval '25 minutes'),
  ('wizcharge-pad', (select id from public.categories where slug = 'accessories'), 'WizCharge Pad',
   'Snaps to the back of your phone and starts charging. No aiming, no lamp-lit fumbling.',
   3499.00, null, 115, false, '#14161b',
   array['https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=900&q=75&auto=format&fit=crop'],
   array['Holds on with magnets', 'Charges through most cases', 'Two-metre cable'],
   '{"Power":"15 W","Cable":"2 m, USB-C","Diameter":"6 cm"}', now() - interval '26 minutes'),
  ('wizcase-carbon', (select id from public.categories where slug = 'accessories'), 'WizCase Carbon',
   'Woven, slim and tougher than it looks. Weighs less than a letter.',
   1799.00, 2299.00, 180, false, '#c8bcb6',
   array['https://images.unsplash.com/photo-1601593346740-925612772716?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 15 g', 'Raised camera edge', 'Works with wireless charging'],
   '{"Thickness":"0.8 mm","Weight":"15 g","Fits":"WizPhone Pro X, Air and Edge"}', now() - interval '27 minutes'),
  ('wizcable', (select id from public.categories where slug = 'accessories'), 'WizCable',
   'One good cable. Two metres long, reinforced at both ends, and white until you spill something.',
   799.00, null, 320, false, '#ececee',
   array['https://images.unsplash.com/photo-1492107376256-4026437926cd?w=900&q=75&auto=format&fit=crop'],
   array['Two metres long', 'Reinforced ends', 'Charges and syncs'],
   '{"Length":"2 m","Connection":"USB-A to USB-C","Power":"Up to 27 W"}', now() - interval '28 minutes'),
  ('wiztune', (select id from public.categories where slug = 'software'), 'WizTune',
   'Record, cut and mix in one calm window. Good enough for a podcast, simple enough for a school play.',
   6999.00, null, 999, false, '#292e30',
   array['https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=900&q=75&auto=format&fit=crop'],
   array['Works with any mic', 'One-click noise clean-up', 'Free updates'],
   '{"Licence":"Two devices","Delivery":"Download","Requires":"8 GB memory, 6 GB storage"}', now() - interval '29 minutes'),
  ('wizcode', (select id from public.categories where slug = 'software'), 'WizCode',
   'A quiet place to write code. Opens in a blink and stays out of your way.',
   4999.00, null, 999, false, '#100909',
   array['https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=900&q=75&auto=format&fit=crop'],
   array['Opens in under a second', 'Works offline', 'Pair with a friend'],
   '{"Licence":"Two devices","Delivery":"Download","Requires":"4 GB memory, 2 GB storage"}', now() - interval '30 minutes')
on conflict (slug) do nothing;

-- Things without a plug, for the shops that do not sell electronics.
insert into public.products (
  slug, category_id, name, description, price, compare_at_price, stock, is_featured, tone, images, features, specifications, created_at
) values
  ('wizsofa', (select id from public.categories where slug = 'furniture'), 'WizSofa',
   'Three seats, deep cushions and a colour that cheers up a rented flat. Every cover unzips and goes in the wash.',
   64990.00, 72990.00, 9, true, '#9c3518',
   array['https://images.unsplash.com/photo-1567016432779-094069958ea5?w=900&q=75&auto=format&fit=crop'],
   array['Washable covers', 'Fits through a 75 cm door', 'Ten-year frame'],
   '{"Seats":"3","Width":"208 cm","Frame":"Solid sheesham","Fabric":"Cotton blend"}', now() - interval '1 seconds'),
  ('wizbrew-espresso', (select id from public.categories where slug = 'kitchen'), 'WizBrew Espresso',
   'Grinds, presses and pours a proper espresso in under a minute. The steam wand is ready when you are.',
   34990.00, 39990.00, 14, true, '#1b1918',
   array['https://images.unsplash.com/photo-1608354580875-30bd4168b351?w=900&q=75&auto=format&fit=crop'],
   array['Built-in grinder', 'Ready in 40 seconds', 'Every seal can be replaced'],
   '{"Pressure":"15 bar","Water":"2 litres","Beans":"250 g","Width":"31 cm"}', now() - interval '2 seconds'),
  ('wizstrum', (select id from public.categories where slug = 'music'), 'WizStrum',
   'A full-size acoustic guitar in warm yellow. Low strings, so the first month hurts less.',
   12990.00, null, 26, true, '#7780b0',
   array['https://images.unsplash.com/photo-1558098329-a11cff621064?w=900&q=75&auto=format&fit=crop'],
   array['Easy on new fingers', 'Solid spruce top', 'Bag and tuner included'],
   '{"Size":"Full size","Top":"Solid spruce","Strings":"6, steel","Weight":"2 kg"}', now() - interval '3 seconds'),
  ('wiztent', (select id from public.categories where slug = 'travel'), 'WizTent',
   'Two people, one lantern, no instructions. Up in four minutes, even with cold hands.',
   12990.00, 14990.00, 21, true, '#10283d',
   array['https://images.unsplash.com/photo-1537905569824-f89f14cceb68?w=900&q=75&auto=format&fit=crop'],
   array['Up in four minutes', 'Holds off heavy rain', 'Packs to 40 cm'],
   '{"Sleeps":"2","Weight":"2.1 kg","Water resistance":"3000 mm","Packed":"40 x 15 cm"}', now() - interval '4 seconds'),
  ('wizride-colour', (select id from public.categories where slug = 'rides'), 'WizRide Colour',
   'One gear, two orange wheels and no excuses. The happiest way to fetch the milk.',
   18990.00, null, 17, true, '#b3b6dc',
   array['https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=900&q=75&auto=format&fit=crop'],
   array['One gear, little to go wrong', 'Steel frame, any size', 'Built and checked before it leaves'],
   '{"Gears":"1","Frame":"Steel","Wheels":"700C","Weight":"11 kg"}', now() - interval '5 seconds'),
  ('wizboard', (select id from public.categories where slug = 'rides'), 'WizBoard',
   'A small, tough board for short trips and long evenings. It fits under an arm or a desk.',
   3499.00, 3999.00, 58, true, '#35444c',
   array['https://images.unsplash.com/photo-1531565637446-32307b194362?w=900&q=75&auto=format&fit=crop'],
   array['Soft wheels for rough roads', 'Holds up to 100 kg', 'Grip you can feel'],
   '{"Length":"56 cm","Wheels":"59 mm, soft","Load":"100 kg","Weight":"1.8 kg"}', now() - interval '6 seconds'),
  ('wizfridge-retro', (select id from public.categories where slug = 'kitchen'), 'WizFridge Retro',
   'Rounded corners outside, a very modern compressor inside. Keeps its cool through a power cut.',
   42990.00, null, 7, false, '#3f9c86',
   array['https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=900&q=75&auto=format&fit=crop'],
   array['Cold for 9 hours without power', 'Runs quietly', 'Door opens left or right'],
   '{"Capacity":"244 litres","Energy rating":"4 star","Height":"150 cm"}', now() - interval '7 seconds'),
  ('wizfit-set', (select id from public.categories where slug = 'fitness'), 'WizFit Set',
   'A mat, a block, a strap and two small weights. Everything for a first month, in one box.',
   2999.00, 3499.00, 64, true, '#d8125e',
   array['https://images.unsplash.com/photo-1591291621164-2c6367723315?w=900&q=75&auto=format&fit=crop'],
   array['Four things in one box', 'Weights with soft grip', 'A plan for 30 days'],
   '{"Mat":"6 mm","Weights":"2 x 1.5 kg","Block":"Firm foam"}', now() - interval '8 seconds'),
  ('wizseat-lounge', (select id from public.categories where slug = 'furniture'), 'WizSeat Lounge',
   'A reading chair with proper arms and a footstool. You will miss your stop, and you are at home.',
   28990.00, 32990.00, 12, false, '#eeb04f',
   array['https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=900&q=75&auto=format&fit=crop'],
   array['Footstool included', 'Stain-resistant velvet', 'Legs screw on by hand'],
   '{"Width":"78 cm","Seat":"44 cm high","Fabric":"Velvet","Load":"140 kg"}', now() - interval '9 seconds'),
  ('wizviolin', (select id from public.categories where slug = 'music'), 'WizViolin',
   'Carved, varnished and set up by hand, so it plays in tune on day one. The neighbours will thank us.',
   15990.00, null, 11, false, '#bdbebd',
   array['https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=900&q=75&auto=format&fit=crop'],
   array['Set up and ready to play', 'Bow, case and rosin included', 'Sizes for children too'],
   '{"Size":"4/4, 3/4 or 1/2","Top":"Spruce","Back":"Maple"}', now() - interval '10 seconds'),
  ('wizpot', (select id from public.categories where slug = 'kitchen'), 'WizPot',
   'One heavy pot for dal, biryani and very good bread. It goes on the flame, then on the dining table.',
   5499.00, null, 43, true, '#ee6b38',
   array['https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=900&q=75&auto=format&fit=crop'],
   array['Works on gas and induction', 'Oven safe to 250 °C', 'Enamel that does not stain'],
   '{"Capacity":"4.7 litres","Material":"Cast iron","Weight":"4.9 kg"}', now() - interval '11 seconds'),
  ('wizride-trail', (select id from public.categories where slug = 'rides'), 'WizRide Trail',
   'Fat tyres, low gears and places to strap everything you own. It does not mind if the road stops.',
   58990.00, 64990.00, 8, false, '#5b4434',
   array['https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=900&q=75&auto=format&fit=crop'],
   array['12 gears for long climbs', 'Mounts for bags and bottles', 'Disc brakes'],
   '{"Gears":"12","Frame":"Aluminium","Wheels":"29 inch","Weight":"13.4 kg"}', now() - interval '12 seconds'),
  ('wizpack-canvas', (select id from public.categories where slug = 'travel'), 'WizPack Canvas',
   'Waxed canvas and leather straps. Rain runs off it, and every trip leaves a mark worth keeping.',
   5999.00, null, 38, false, '#adaca6',
   array['https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=900&q=75&auto=format&fit=crop'],
   array['Sheds rain', 'Padded laptop sleeve', 'Straps can be replaced'],
   '{"Capacity":"22 litres","Material":"Waxed canvas, leather","Weight":"1.3 kg"}', now() - interval '13 seconds'),
  ('wizstrum-electric', (select id from public.categories where slug = 'music'), 'WizStrum Electric',
   'Deep blue-green, two warm pickups and a neck that fits most hands. Quiet unplugged, not at all quiet otherwise.',
   32990.00, null, 13, false, '#041d1f',
   array['https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=900&q=75&auto=format&fit=crop'],
   array['Two humbucking pickups', 'Holds its tuning', 'Hard case included'],
   '{"Body":"Mahogany, maple top","Pickups":"2","Weight":"3.9 kg"}', now() - interval '14 seconds'),
  ('wizseat-shell', (select id from public.categories where slug = 'furniture'), 'WizSeat Shell',
   'A light chair for a kitchen, a café or a second desk. Wipes clean and moves easily.',
   6499.00, null, 52, false, '#85a8ac',
   array['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&q=75&auto=format&fit=crop'],
   array['Wipes clean', 'Padded seat', 'Beech legs'],
   '{"Seat":"46 cm high","Legs":"Beech","Load":"120 kg","Weight":"4.6 kg"}', now() - interval '15 seconds'),
  ('wizkettle', (select id from public.categories where slug = 'kitchen'), 'WizKettle',
   'A steel stove kettle that has not needed improving in eighty years. So we did not.',
   1999.00, null, 71, false, '#472f2c',
   array['https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=900&q=75&auto=format&fit=crop'],
   array['No plug, no parts to fail', 'Handle stays cool', 'Holds chai for eight'],
   '{"Capacity":"2.5 litres","Material":"Stainless steel","Works":"Gas and induction"}', now() - interval '16 seconds'),
  ('wizroll', (select id from public.categories where slug = 'travel'), 'WizRoll',
   'A cabin case with wheels that turn without a sound. If one breaks, you can swap it in a minute.',
   8990.00, 10990.00, 29, false, '#2b342e',
   array['https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=900&q=75&auto=format&fit=crop'],
   array['Wheels you can replace', 'Fits Indian cabin limits', 'Built-in lock'],
   '{"Capacity":"38 litres","Size":"55 x 35 x 23 cm","Weight":"2.9 kg"}', now() - interval '17 seconds'),
  ('wizpiano-88', (select id from public.categories where slug = 'music'), 'WizPiano 88',
   'Eighty-eight weighted keys and a headphone socket. Practise at midnight without a letter under the door.',
   49990.00, 54990.00, 6, false, '#161310',
   array['https://images.unsplash.com/photo-1546058256-47154de4046c?w=900&q=75&auto=format&fit=crop'],
   array['Weighted keys', 'Two headphone sockets', 'Lessons in the app'],
   '{"Keys":"88, weighted","Sounds":"24","Width":"136 cm","Weight":"37 kg"}', now() - interval '18 seconds'),
  ('wizride-city', (select id from public.categories where slug = 'rides'), 'WizRide City',
   'An upright, easy ride with a leather saddle that gets better every year. For work, for markets, for no reason.',
   24990.00, null, 15, false, '#d7d8d8',
   array['https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=900&q=75&auto=format&fit=crop'],
   array['Eight gears', 'Leather saddle and grips', 'Mudguards in the box'],
   '{"Gears":"8","Frame":"Aluminium","Wheels":"700C","Weight":"12 kg"}', now() - interval '19 seconds'),
  ('wizwardrobe', (select id from public.categories where slug = 'furniture'), 'WizWardrobe',
   'Two doors, two deep drawers and a rail that does not sag. Our carpenter puts it together in your room.',
   38990.00, null, 5, false, '#a9683a',
   array['https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=900&q=75&auto=format&fit=crop'],
   array['Put together for you', 'Soft-close doors', 'Solid wood front'],
   '{"Height":"205 cm","Width":"110 cm","Wood":"Mango","Inside":"Rail, 3 shelves, 2 drawers"}', now() - interval '20 seconds'),
  ('wizflask', (select id from public.categories where slug = 'travel'), 'WizFlask',
   'Cold for a day, hot for half of one. No logo, no straw, no leaks.',
   1299.00, null, 140, false, '#5f8d6e',
   array['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&q=75&auto=format&fit=crop'],
   array['Cold for 24 hours', 'Never leaks', 'Dishwasher safe'],
   '{"Capacity":"750 ml","Material":"Steel, double wall","Weight":"340 g"}', now() - interval '21 seconds'),
  ('wizlift', (select id from public.categories where slug = 'fitness'), 'WizLift',
   'A pair of six-sided weights that stay where you put them. Rubber ends, so the floor survives.',
   4999.00, null, 34, false, '#e9e9e9',
   array['https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=900&q=75&auto=format&fit=crop'],
   array['Do not roll away', 'Kind to floors', 'Sold in pairs'],
   '{"Weight":"2 x 5 kg","Handle":"Steel, 28 mm","Ends":"Rubber"}', now() - interval '22 seconds'),
  ('wizdrum-kit', (select id from public.categories where slug = 'music'), 'WizDrum Kit',
   'Five deep red drums, three cymbals and a stool. Quiet pads are in the box, for the sake of peace.',
   54990.00, null, 4, false, '#4a1220',
   array['https://images.unsplash.com/photo-1461784121038-f088ca1e7714?w=900&q=75&auto=format&fit=crop'],
   array['Quiet pads included', 'Cymbals and stool included', 'Birch shells'],
   '{"Drums":"5","Cymbals":"3","Shells":"Birch"}', now() - interval '23 seconds'),
  ('wizblend', (select id from public.categories where slug = 'kitchen'), 'WizBlend',
   'Mango to milkshake in nine seconds. A glass jar, a serious motor and one big switch.',
   4999.00, 5999.00, 49, false, '#f0962e',
   array['https://images.unsplash.com/photo-1585515320310-259814833e62?w=900&q=75&auto=format&fit=crop'],
   array['Glass jar, not plastic', 'Blades you can sharpen', 'Quiet enough for 6 am'],
   '{"Motor":"750 W","Jar":"1.5 litres, glass","Cable":"1.2 m"}', now() - interval '24 seconds'),
  ('wizseat-stool', (select id from public.categories where slug = 'furniture'), 'WizSeat Stool',
   'A tall stool made by hand in Srinagar. Slot in the seat, so you can carry it with one hand.',
   3999.00, null, 47, false, '#a5c9d9',
   array['https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=75&auto=format&fit=crop'],
   array['Made by hand', 'Carries with one hand', 'Takes 150 kg'],
   '{"Height":"65 cm","Wood":"Ash","Weight":"3.2 kg"}', now() - interval '25 seconds'),
  ('wizshades', (select id from public.categories where slug = 'travel'), 'WizShades',
   'Thin gold frames, dark green lenses. Full sun protection, and they suit nearly every face.',
   2499.00, null, 83, false, '#f7f5f3',
   array['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=75&auto=format&fit=crop'],
   array['Blocks all UV', 'Spring hinges', 'Case included'],
   '{"Lens":"Polarised","Frame":"Steel","Weight":"22 g"}', now() - interval '26 seconds'),
  ('wizmat', (select id from public.categories where slug = 'fitness'), 'WizMat',
   'Natural rubber that grips when you sweat. Rolls flat the first time and every time.',
   1799.00, null, 96, false, '#3b938c',
   array['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=900&q=75&auto=format&fit=crop'],
   array['Grips when wet', 'Rolls out flat', 'Strap included'],
   '{"Size":"183 x 61 cm","Thickness":"5 mm","Material":"Natural rubber"}', now() - interval '27 seconds'),
  ('wizride-carbon', (select id from public.categories where slug = 'rides'), 'WizRide Carbon',
   'Seven kilos of black carbon that goes where you look. For people who own the tight shorts already.',
   149990.00, 169990.00, 3, false, '#303030',
   array['https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=900&q=75&auto=format&fit=crop'],
   array['Weighs 7.2 kg', 'Electronic gears', 'Fitted to you in the shop'],
   '{"Gears":"24, electronic","Frame":"Carbon","Weight":"7.2 kg"}', now() - interval '28 seconds'),
  ('wizcups', (select id from public.categories where slug = 'kitchen'), 'WizCups',
   'Six small cups, thrown and glazed by hand. No two match, which is the point.',
   1899.00, null, 88, false, '#c7c5bc',
   array['https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900&q=75&auto=format&fit=crop'],
   array['Set of six', 'Thrown by hand', 'Microwave safe'],
   '{"Capacity":"180 ml each","Material":"Stoneware","Set":"6"}', now() - interval '29 seconds'),
  ('wizclock', (select id from public.categories where slug = 'furniture'), 'WizClock',
   'Big numbers and no tick. You can read it across a classroom and forget it in a bedroom.',
   1499.00, null, 77, false, '#eae9ef',
   array['https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=900&q=75&auto=format&fit=crop'],
   array['Silent', 'Readable at 15 metres', 'One battery a year'],
   '{"Diameter":"30 cm","Glass":"Mineral","Battery":"1 x AA"}', now() - interval '30 seconds'),
  ('wizfold', (select id from public.categories where slug = 'travel'), 'WizFold',
   'Six cards, some cash and nothing else. The leather darkens with you.',
   1999.00, null, 102, false, '#434d4e',
   array['https://images.unsplash.com/photo-1627123424574-724758594e93?w=900&q=75&auto=format&fit=crop'],
   array['Thin when full', 'Full-grain leather', 'Stitched by hand'],
   '{"Holds":"6 cards and notes","Material":"Full-grain leather","Weight":"48 g"}', now() - interval '31 seconds'),
  ('wizpull-bands', (select id from public.categories where slug = 'fitness'), 'WizPull Bands',
   'A gym that weighs less than a banana. Three strengths, two handles and a hook for the door.',
   899.00, 1199.00, 130, false, '#7b645b',
   array['https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=900&q=75&auto=format&fit=crop'],
   array['Three strengths', 'Door hook included', 'Fits in a pocket'],
   '{"Strengths":"5, 10 and 15 kg","Length":"1.2 m","Weight":"110 g"}', now() - interval '32 seconds')
on conflict (slug) do nothing;

-- The first fifteen have been on sale for a while.
update public.products set created_at = now() - interval '200 days'
where slug in ('wizphone-pro-x', 'wizphone-lite', 'wizbook-air-14', 'wizpad-ultra', 'wiztv-ultra-65', 'wiztv-43', 'wizwatch-elite', 'wizwatch-lite', 'wizsound-studio', 'wizbuds-pro', 'wizsound-wired', 'wizhome-smart-lock', 'wizkeys-wireless', 'wizmouse', 'wizos-desktop')
  and created_at > now() - interval '30 days';

-- They were first priced in dollars. A price that somebody has changed is left alone.
update public.products set
  price = case slug
    when 'wizphone-pro-x' then 109990
    when 'wizphone-lite' then 24990
    when 'wizbook-air-14' then 89990
    when 'wizpad-ultra' then 69990
    when 'wiztv-ultra-65' then 149990
    when 'wiztv-43' then 31990
    when 'wizwatch-elite' then 32990
    when 'wizwatch-lite' then 8999
    when 'wizsound-studio' then 22990
    when 'wizbuds-pro' then 14990
    when 'wizsound-wired' then 1999
    when 'wizhome-smart-lock' then 17990
    when 'wizkeys-wireless' then 5999
    when 'wizmouse' then 1999
    when 'wizos-desktop' then 8999
    end,
  compare_at_price = case slug
    when 'wizphone-pro-x' then 124990
    when 'wizpad-ultra' then 76990
    when 'wiztv-ultra-65' then 184990
    when 'wizwatch-lite' then 10999
    when 'wizsound-studio' then 27990
    end
where (slug, price) in (
  ('wizphone-pro-x', 1299.00),
  ('wizphone-lite', 499.00),
  ('wizbook-air-14', 1099.00),
  ('wizpad-ultra', 849.00),
  ('wiztv-ultra-65', 1799.00),
  ('wiztv-43', 449.00),
  ('wizwatch-elite', 399.00),
  ('wizwatch-lite', 149.00),
  ('wizsound-studio', 279.00),
  ('wizbuds-pro', 179.00),
  ('wizsound-wired', 49.00),
  ('wizhome-smart-lock', 229.00),
  ('wizkeys-wireless', 89.00),
  ('wizmouse', 39.00),
  ('wizos-desktop', 129.00)
);

update public.products set specifications = jsonb_set(specifications, '{Screen size}', '"165 cm (65 inches)"')
where slug = 'wiztv-ultra-65' and specifications ->> 'Screen size' = '65 inches';
update public.products set specifications = jsonb_set(specifications, '{Screen size}', '"109 cm (43 inches)"')
where slug = 'wiztv-43' and specifications ->> 'Screen size' = '43 inches';

-- The first WizPhone Pro X photo showed other companies' apps.
update public.products
set images = array['https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=900&q=75&auto=format&fit=crop']
where slug = 'wizphone-pro-x' and images[1] like '%photo-1511707171634-%';

update public.products set tone = case slug
  when 'wizphone-pro-x' then '#03081a'
  when 'wizphone-lite' then '#b3a68f'
  when 'wizbook-air-14' then '#d7c4ae'
  when 'wizpad-ultra' then '#323639'
  when 'wiztv-ultra-65' then '#765a4a'
  when 'wiztv-43' then '#dfe2e1'
  when 'wizwatch-elite' then '#d8dfe8'
  when 'wizwatch-lite' then '#dcdada'
  when 'wizsound-studio' then '#fcc828'
  when 'wizbuds-pro' then '#c5c6c6'
  when 'wizsound-wired' then '#f6f6f6'
  when 'wizhome-smart-lock' then '#252517'
  when 'wizkeys-wireless' then '#aea9a1'
  when 'wizmouse' then '#c9c4c2'
  when 'wizos-desktop' then '#4a4c52'
  when 'wizphone-air' then '#acb3bb'
  when 'wizphone-edge' then '#670602'
  when 'wizphone-vision' then '#ececf1'
  when 'wizbook-pro-16' then '#030404'
  when 'wizone-desktop' then '#e6e5e5'
  when 'wizview-27' then '#a76f36'
  when 'wizview-ultrawide' then '#b4a0d6'
  when 'wizpad-sketch' then '#644636'
  when 'wiztv-glow-55' then '#161f33'
  when 'wiztv-slim-50' then '#dbceb0'
  when 'wizband' then '#e8e1e6'
  when 'wizwatch-classic' then '#000000'
  when 'wizwatch-sport' then '#e2e5e9'
  when 'wizsound-air' then '#eae9ea'
  when 'wizsound-pop' then '#fea98b'
  when 'wizsound-heritage' then '#2a1d0d'
  when 'wizsound-reference' then '#cca37a'
  when 'wizsound-shelf' then '#030507'
  when 'wizmic-studio' then '#1b1d21'
  when 'wizhome-speaker' then '#e7e7e9'
  when 'wizhome-thermostat' then '#b6b5b4'
  when 'wizhome-vacuum' then '#dddddd'
  when 'wizhome-lamp' then '#fafafc'
  when 'wizhome-pendant' then '#eaeaea'
  when 'wizhome-starter' then '#cececb'
  when 'wiznet-router' then '#958e90'
  when 'wizkeys-mechanical' then '#cecdcd'
  when 'wizkeys-full' then '#e2e2e3'
  when 'wizcharge-65' then '#d8dce7'
  when 'wizpack-daily' then '#c2c6d0'
  when 'wizpack-leather' then '#74393b'
  when 'wizrig-tower' then '#01020f'
  when 'wizbook-storm' then '#230266'
  when 'wizplay-controller' then '#8861b3'
  when 'wizvision-vr' then '#7b8dcd'
  when 'wizmouse-pro' then '#262626'
  when 'wizkeys-colour' then '#f2f3f4'
  when 'wizfly-explorer' then '#0c1410'
  when 'wizfly-mini' then '#86b8ca'
  when 'wizlens-35' then '#1c0a04'
  end
where tone is null;

-- People ------------------------------------------------------------------------

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change, email_change_token_new
) values
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000101', 'authenticated', 'authenticated', 'maya@wiztech.example', '', now() - interval '210 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Maya Iyer"}', now() - interval '210 days', now() - interval '210 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000102', 'authenticated', 'authenticated', 'rohan@wiztech.example', '', now() - interval '205 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Rohan Mehta"}', now() - interval '205 days', now() - interval '205 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000103', 'authenticated', 'authenticated', 'sana@wiztech.example', '', now() - interval '190 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Sana Qureshi"}', now() - interval '190 days', now() - interval '190 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000104', 'authenticated', 'authenticated', 'priya@wiztech.example', '', now() - interval '160 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Priya Shah"}', now() - interval '160 days', now() - interval '160 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000105', 'authenticated', 'authenticated', 'dev@wiztech.example', '', now() - interval '154 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Dev Kulkarni"}', now() - interval '154 days', now() - interval '154 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000106', 'authenticated', 'authenticated', 'thomas@wiztech.example', '', now() - interval '148 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Thomas Kurian"}', now() - interval '148 days', now() - interval '148 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000107', 'authenticated', 'authenticated', 'aisha@wiztech.example', '', now() - interval '131 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Aisha Rahman"}', now() - interval '131 days', now() - interval '131 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000108', 'authenticated', 'authenticated', 'leo@wiztech.example', '', now() - interval '126 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Leo D’Souza"}', now() - interval '126 days', now() - interval '126 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000109', 'authenticated', 'authenticated', 'nina@wiztech.example', '', now() - interval '117 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Nina Lyngdoh"}', now() - interval '117 days', now() - interval '117 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000110', 'authenticated', 'authenticated', 'arjun@wiztech.example', '', now() - interval '103 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Arjun Nair"}', now() - interval '103 days', now() - interval '103 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000111', 'authenticated', 'authenticated', 'kavya@wiztech.example', '', now() - interval '96 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Kavya Reddy"}', now() - interval '96 days', now() - interval '96 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000112', 'authenticated', 'authenticated', 'vikram@wiztech.example', '', now() - interval '88 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Vikram Singh"}', now() - interval '88 days', now() - interval '88 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000113', 'authenticated', 'authenticated', 'ananya@wiztech.example', '', now() - interval '71 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Ananya Bose"}', now() - interval '71 days', now() - interval '71 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000114', 'authenticated', 'authenticated', 'karan@wiztech.example', '', now() - interval '64 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Karan Verma"}', now() - interval '64 days', now() - interval '64 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000115', 'authenticated', 'authenticated', 'ira@wiztech.example', '', now() - interval '52 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Ira Kapoor"}', now() - interval '52 days', now() - interval '52 days', '', '', '', '')
on conflict do nothing;

insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at) values
  ('00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000101', '{"sub":"00000000-0000-4000-8000-000000000101","email":"maya@wiztech.example","email_verified":true}', 'email', now() - interval '210 days', now() - interval '210 days', now() - interval '210 days'),
  ('00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000102', '{"sub":"00000000-0000-4000-8000-000000000102","email":"rohan@wiztech.example","email_verified":true}', 'email', now() - interval '205 days', now() - interval '205 days', now() - interval '205 days'),
  ('00000000-0000-4000-8000-000000000103', '00000000-0000-4000-8000-000000000103', '{"sub":"00000000-0000-4000-8000-000000000103","email":"sana@wiztech.example","email_verified":true}', 'email', now() - interval '190 days', now() - interval '190 days', now() - interval '190 days'),
  ('00000000-0000-4000-8000-000000000104', '00000000-0000-4000-8000-000000000104', '{"sub":"00000000-0000-4000-8000-000000000104","email":"priya@wiztech.example","email_verified":true}', 'email', now() - interval '160 days', now() - interval '160 days', now() - interval '160 days'),
  ('00000000-0000-4000-8000-000000000105', '00000000-0000-4000-8000-000000000105', '{"sub":"00000000-0000-4000-8000-000000000105","email":"dev@wiztech.example","email_verified":true}', 'email', now() - interval '154 days', now() - interval '154 days', now() - interval '154 days'),
  ('00000000-0000-4000-8000-000000000106', '00000000-0000-4000-8000-000000000106', '{"sub":"00000000-0000-4000-8000-000000000106","email":"thomas@wiztech.example","email_verified":true}', 'email', now() - interval '148 days', now() - interval '148 days', now() - interval '148 days'),
  ('00000000-0000-4000-8000-000000000107', '00000000-0000-4000-8000-000000000107', '{"sub":"00000000-0000-4000-8000-000000000107","email":"aisha@wiztech.example","email_verified":true}', 'email', now() - interval '131 days', now() - interval '131 days', now() - interval '131 days'),
  ('00000000-0000-4000-8000-000000000108', '00000000-0000-4000-8000-000000000108', '{"sub":"00000000-0000-4000-8000-000000000108","email":"leo@wiztech.example","email_verified":true}', 'email', now() - interval '126 days', now() - interval '126 days', now() - interval '126 days'),
  ('00000000-0000-4000-8000-000000000109', '00000000-0000-4000-8000-000000000109', '{"sub":"00000000-0000-4000-8000-000000000109","email":"nina@wiztech.example","email_verified":true}', 'email', now() - interval '117 days', now() - interval '117 days', now() - interval '117 days'),
  ('00000000-0000-4000-8000-000000000110', '00000000-0000-4000-8000-000000000110', '{"sub":"00000000-0000-4000-8000-000000000110","email":"arjun@wiztech.example","email_verified":true}', 'email', now() - interval '103 days', now() - interval '103 days', now() - interval '103 days'),
  ('00000000-0000-4000-8000-000000000111', '00000000-0000-4000-8000-000000000111', '{"sub":"00000000-0000-4000-8000-000000000111","email":"kavya@wiztech.example","email_verified":true}', 'email', now() - interval '96 days', now() - interval '96 days', now() - interval '96 days'),
  ('00000000-0000-4000-8000-000000000112', '00000000-0000-4000-8000-000000000112', '{"sub":"00000000-0000-4000-8000-000000000112","email":"vikram@wiztech.example","email_verified":true}', 'email', now() - interval '88 days', now() - interval '88 days', now() - interval '88 days'),
  ('00000000-0000-4000-8000-000000000113', '00000000-0000-4000-8000-000000000113', '{"sub":"00000000-0000-4000-8000-000000000113","email":"ananya@wiztech.example","email_verified":true}', 'email', now() - interval '71 days', now() - interval '71 days', now() - interval '71 days'),
  ('00000000-0000-4000-8000-000000000114', '00000000-0000-4000-8000-000000000114', '{"sub":"00000000-0000-4000-8000-000000000114","email":"karan@wiztech.example","email_verified":true}', 'email', now() - interval '64 days', now() - interval '64 days', now() - interval '64 days'),
  ('00000000-0000-4000-8000-000000000115', '00000000-0000-4000-8000-000000000115', '{"sub":"00000000-0000-4000-8000-000000000115","email":"ira@wiztech.example","email_verified":true}', 'email', now() - interval '52 days', now() - interval '52 days', now() - interval '52 days')
on conflict do nothing;

update public.profiles set role = 'staff', location = 'Bengaluru, Karnataka', bio = 'Community editor. I run the journal and the photo threads.', created_at = now() - interval '210 days'
where id = '00000000-0000-4000-8000-000000000101' and bio = '';
update public.profiles set role = 'staff', location = 'Bengaluru, Karnataka', bio = 'Head of product. If it is on the shelf, I have lived with it first.', created_at = now() - interval '205 days'
where id = '00000000-0000-4000-8000-000000000102' and bio = '';
update public.profiles set role = 'staff', location = 'Bengaluru, Karnataka', bio = 'Customer care lead. Ask me about repairs, returns and batteries.', created_at = now() - interval '190 days'
where id = '00000000-0000-4000-8000-000000000103' and bio = '';
update public.profiles set role = 'user', location = 'Mumbai, Maharashtra', bio = 'Street and wedding photographer. Mostly awake when the light is good.', created_at = now() - interval '160 days'
where id = '00000000-0000-4000-8000-000000000104' and bio = '';
update public.profiles set role = 'user', location = 'Pune, Maharashtra', bio = 'Backend developer. Strong opinions about keyboards, few about anything else.', created_at = now() - interval '154 days'
where id = '00000000-0000-4000-8000-000000000105' and bio = '';
update public.profiles set role = 'user', location = 'Kochi, Kerala', bio = 'Freelance writer working on a first novel, slowly.', created_at = now() - interval '148 days'
where id = '00000000-0000-4000-8000-000000000106' and bio = '';
update public.profiles set role = 'user', location = 'Lucknow, Uttar Pradesh', bio = 'Fourth-year medical student. Everything I own fits in one backpack.', created_at = now() - interval '131 days'
where id = '00000000-0000-4000-8000-000000000107' and bio = '';
update public.profiles set role = 'user', location = 'Panaji, Goa', bio = 'Illustrator. Children’s books by day, posters by night.', created_at = now() - interval '126 days'
where id = '00000000-0000-4000-8000-000000000108' and bio = '';
update public.profiles set role = 'user', location = 'Shillong, Meghalaya', bio = 'Trail runner and running coach. It is raining here.', created_at = now() - interval '117 days'
where id = '00000000-0000-4000-8000-000000000109' and bio = '';
update public.profiles set role = 'user', location = 'Chennai, Tamil Nadu', bio = 'Producer and podcast host. My studio used to be a garage.', created_at = now() - interval '103 days'
where id = '00000000-0000-4000-8000-000000000110' and bio = '';
update public.profiles set role = 'user', location = 'Hyderabad, Telangana', bio = 'Two kids, one sofa, a very serious Friday film night.', created_at = now() - interval '96 days'
where id = '00000000-0000-4000-8000-000000000111' and bio = '';
update public.profiles set role = 'user', location = 'Jaipur, Rajasthan', bio = 'Restoring my grandparents’ house one room at a time.', created_at = now() - interval '88 days'
where id = '00000000-0000-4000-8000-000000000112' and bio = '';
update public.profiles set role = 'user', location = 'Kolkata, West Bengal', bio = 'Interface designer. I tidy desks to relax.', created_at = now() - interval '71 days'
where id = '00000000-0000-4000-8000-000000000113' and bio = '';
update public.profiles set role = 'user', location = 'Bengaluru, Karnataka', bio = 'I play, I stream, I occasionally sleep.', created_at = now() - interval '64 days'
where id = '00000000-0000-4000-8000-000000000114' and bio = '';
update public.profiles set role = 'user', location = 'New Delhi, Delhi', bio = 'Travel filmmaker with two drones and one pair of shoes.', created_at = now() - interval '52 days'
where id = '00000000-0000-4000-8000-000000000115' and bio = '';

-- Eight customers who run something of their own.
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change, email_change_token_new
) values
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000116', 'authenticated', 'authenticated', 'meera@wiztech.example', '', now() - interval '46 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Meera Patel"}', now() - interval '46 days', now() - interval '46 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000117', 'authenticated', 'authenticated', 'siddharth@wiztech.example', '', now() - interval '43 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Siddharth Rao"}', now() - interval '43 days', now() - interval '43 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000118', 'authenticated', 'authenticated', 'harpreet@wiztech.example', '', now() - interval '39 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Harpreet Gill"}', now() - interval '39 days', now() - interval '39 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000119', 'authenticated', 'authenticated', 'rhea@wiztech.example', '', now() - interval '35 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Rhea Fernandes"}', now() - interval '35 days', now() - interval '35 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000120', 'authenticated', 'authenticated', 'imran@wiztech.example', '', now() - interval '31 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Imran Wani"}', now() - interval '31 days', now() - interval '31 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000121', 'authenticated', 'authenticated', 'divya@wiztech.example', '', now() - interval '28 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Divya Menon"}', now() - interval '28 days', now() - interval '28 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000122', 'authenticated', 'authenticated', 'tenzin@wiztech.example', '', now() - interval '24 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Tenzin Dolma"}', now() - interval '24 days', now() - interval '24 days', '', '', '', ''),
  ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000123', 'authenticated', 'authenticated', 'zara@wiztech.example', '', now() - interval '20 days',
   '{"provider": "email", "providers": ["email"]}', '{"name":"Zara Merchant"}', now() - interval '20 days', now() - interval '20 days', '', '', '', '')
on conflict do nothing;

insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at) values
  ('00000000-0000-4000-8000-000000000116', '00000000-0000-4000-8000-000000000116', '{"sub":"00000000-0000-4000-8000-000000000116","email":"meera@wiztech.example","email_verified":true}', 'email', now() - interval '46 days', now() - interval '46 days', now() - interval '46 days'),
  ('00000000-0000-4000-8000-000000000117', '00000000-0000-4000-8000-000000000117', '{"sub":"00000000-0000-4000-8000-000000000117","email":"siddharth@wiztech.example","email_verified":true}', 'email', now() - interval '43 days', now() - interval '43 days', now() - interval '43 days'),
  ('00000000-0000-4000-8000-000000000118', '00000000-0000-4000-8000-000000000118', '{"sub":"00000000-0000-4000-8000-000000000118","email":"harpreet@wiztech.example","email_verified":true}', 'email', now() - interval '39 days', now() - interval '39 days', now() - interval '39 days'),
  ('00000000-0000-4000-8000-000000000119', '00000000-0000-4000-8000-000000000119', '{"sub":"00000000-0000-4000-8000-000000000119","email":"rhea@wiztech.example","email_verified":true}', 'email', now() - interval '35 days', now() - interval '35 days', now() - interval '35 days'),
  ('00000000-0000-4000-8000-000000000120', '00000000-0000-4000-8000-000000000120', '{"sub":"00000000-0000-4000-8000-000000000120","email":"imran@wiztech.example","email_verified":true}', 'email', now() - interval '31 days', now() - interval '31 days', now() - interval '31 days'),
  ('00000000-0000-4000-8000-000000000121', '00000000-0000-4000-8000-000000000121', '{"sub":"00000000-0000-4000-8000-000000000121","email":"divya@wiztech.example","email_verified":true}', 'email', now() - interval '28 days', now() - interval '28 days', now() - interval '28 days'),
  ('00000000-0000-4000-8000-000000000122', '00000000-0000-4000-8000-000000000122', '{"sub":"00000000-0000-4000-8000-000000000122","email":"tenzin@wiztech.example","email_verified":true}', 'email', now() - interval '24 days', now() - interval '24 days', now() - interval '24 days'),
  ('00000000-0000-4000-8000-000000000123', '00000000-0000-4000-8000-000000000123', '{"sub":"00000000-0000-4000-8000-000000000123","email":"zara@wiztech.example","email_verified":true}', 'email', now() - interval '20 days', now() - interval '20 days', now() - interval '20 days')
on conflict do nothing;

update public.profiles set role = 'user', location = 'Ahmedabad, Gujarat', bio = 'I run a café with nine tables. The chai is better than the wifi.', created_at = now() - interval '46 days'
where id = '00000000-0000-4000-8000-000000000116' and bio = '';
update public.profiles set role = 'user', location = 'Mysuru, Karnataka', bio = 'Retired bank manager. Learning the guitar at sixty-three.', created_at = now() - interval '43 days'
where id = '00000000-0000-4000-8000-000000000117' and bio = '';
update public.profiles set role = 'user', location = 'Chandigarh', bio = 'I own a cycle repair shop and lead the Sunday ride.', created_at = now() - interval '39 days'
where id = '00000000-0000-4000-8000-000000000118' and bio = '';
update public.profiles set role = 'user', location = 'Mangaluru, Karnataka', bio = 'Baker. Awake before the birds, asleep before the news.', created_at = now() - interval '35 days'
where id = '00000000-0000-4000-8000-000000000119' and bio = '';
update public.profiles set role = 'user', location = 'Srinagar, Jammu and Kashmir', bio = 'Carpenter, like my father. I make chairs that outlive people.', created_at = now() - interval '31 days'
where id = '00000000-0000-4000-8000-000000000120' and bio = '';
update public.profiles set role = 'user', location = 'Thiruvananthapuram, Kerala', bio = 'I teach yoga on a terrace, and on Zoom when it rains.', created_at = now() - interval '28 days'
where id = '00000000-0000-4000-8000-000000000121' and bio = '';
update public.profiles set role = 'user', location = 'Leh, Ladakh', bio = 'Trekking guide. My office is 3,500 metres up.', created_at = now() - interval '24 days'
where id = '00000000-0000-4000-8000-000000000122' and bio = '';
update public.profiles set role = 'user', location = 'Surat, Gujarat', bio = 'I run a small clothes shop with a very large mirror.', created_at = now() - interval '20 days'
where id = '00000000-0000-4000-8000-000000000123' and bio = '';

-- Reviews -----------------------------------------------------------------------

-- The first version of these had no accounts behind them.
delete from public.reviews where user_id is null and id::text like '00000000-0000-4000-8000-%';

insert into public.reviews (id, product_id, user_id, rating, comment, created_at) values
  ('00000000-0000-4000-8000-000000000001', (select id from public.products where slug = 'wizphone-pro-x'), '00000000-0000-4000-8000-000000000104', 5,
   'The camera is the reason I bought it and it has not let me down. I shot half a wedding on it when my main body died before the baraat.', now() - interval '24 days'),
  ('00000000-0000-4000-8000-000000000002', (select id from public.products where slug = 'wizphone-pro-x'), '00000000-0000-4000-8000-000000000105', 4,
   'Great screen and battery. A little large for one hand.', now() - interval '42 days'),
  ('00000000-0000-4000-8000-000000000003', (select id from public.products where slug = 'wizphone-lite'), '00000000-0000-4000-8000-000000000107', 4,
   'Does everything I need on a student budget, and the battery still has plenty left after a hospital shift.', now() - interval '39 days'),
  ('00000000-0000-4000-8000-000000000004', (select id from public.products where slug = 'wizbook-air-14'), '00000000-0000-4000-8000-000000000106', 5,
   'Completely silent, and I leave the charger at home. Forty thousand words on it so far.', now() - interval '26 days'),
  ('00000000-0000-4000-8000-000000000005', (select id from public.products where slug = 'wizbook-air-14'), '00000000-0000-4000-8000-000000000107', 4,
   'Light and quick. I would have liked one more USB port.', now() - interval '61 days'),
  ('00000000-0000-4000-8000-000000000006', (select id from public.products where slug = 'wizpad-ultra'), '00000000-0000-4000-8000-000000000108', 5,
   'I colour full spreads on it. The pen feels natural and the screen is big enough for a real page.', now() - interval '45 days'),
  ('00000000-0000-4000-8000-000000000007', (select id from public.products where slug = 'wiztv-ultra-65'), '00000000-0000-4000-8000-000000000111', 5,
   'The picture is superb and it sits flat against the wall. Friday film night has never been better attended.', now() - interval '38 days'),
  ('00000000-0000-4000-8000-000000000008', (select id from public.products where slug = 'wiztv-43'), '00000000-0000-4000-8000-000000000112', 4,
   'Right size for our bedroom. Easy to set up, even with dust everywhere.', now() - interval '50 days'),
  ('00000000-0000-4000-8000-000000000009', (select id from public.products where slug = 'wizwatch-elite'), '00000000-0000-4000-8000-000000000109', 5,
   'Comfortable enough to sleep in, and the GPS has been accurate on every trail I have taken it up.', now() - interval '23 days'),
  ('00000000-0000-4000-8000-000000000010', (select id from public.products where slug = 'wizwatch-elite'), '00000000-0000-4000-8000-000000000114', 4,
   'Very good watch. I charge it every other day.', now() - interval '35 days'),
  ('00000000-0000-4000-8000-000000000011', (select id from public.products where slug = 'wizwatch-lite'), '00000000-0000-4000-8000-000000000113', 4,
   'Simple, light and the battery really does last a week.', now() - interval '31 days'),
  ('00000000-0000-4000-8000-000000000012', (select id from public.products where slug = 'wizsound-studio'), '00000000-0000-4000-8000-000000000110', 5,
   'I wear these for hours between sessions. The noise cancelling is very good and the bass stays honest.', now() - interval '27 days'),
  ('00000000-0000-4000-8000-000000000013', (select id from public.products where slug = 'wizsound-studio'), '00000000-0000-4000-8000-000000000115', 5,
   'Two nights on a train, no headache. That is my whole review.', now() - interval '16 days'),
  ('00000000-0000-4000-8000-000000000014', (select id from public.products where slug = 'wizbuds-pro'), '00000000-0000-4000-8000-000000000109', 4,
   'They stay put when I run, even downhill. The case is small enough for a pocket.', now() - interval '30 days'),
  ('00000000-0000-4000-8000-000000000015', (select id from public.products where slug = 'wizhome-smart-lock'), '00000000-0000-4000-8000-000000000112', 5,
   'Fitted it myself in ten minutes. Sending a key to the plumber was easier than hiding one under a flowerpot.', now() - interval '33 days'),
  ('00000000-0000-4000-8000-000000000016', (select id from public.products where slug = 'wizkeys-wireless'), '00000000-0000-4000-8000-000000000113', 5,
   'Quiet, and switching between my laptop and tablet is instant.', now() - interval '49 days'),
  ('00000000-0000-4000-8000-000000000017', (select id from public.products where slug = 'wizphone-air'), '00000000-0000-4000-8000-000000000115', 5,
   'I forget it is in my pocket. The perfect travel phone.', now() - interval '18 days'),
  ('00000000-0000-4000-8000-000000000018', (select id from public.products where slug = 'wizphone-edge'), '00000000-0000-4000-8000-000000000114', 4,
   'Superb for films and games. A case is a good idea.', now() - interval '14 days'),
  ('00000000-0000-4000-8000-000000000019', (select id from public.products where slug = 'wizphone-vision'), '00000000-0000-4000-8000-000000000104', 5,
   'My second camera has been in a drawer since I bought this. Night shots are unreal.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000020', (select id from public.products where slug = 'wizbook-pro-16'), '00000000-0000-4000-8000-000000000104', 5,
   'A full wedding used to export overnight. Now it is done before my chai goes cold.', now() - interval '29 days'),
  ('00000000-0000-4000-8000-000000000021', (select id from public.products where slug = 'wizbook-pro-16'), '00000000-0000-4000-8000-000000000105', 5,
   'Quiet even when every test suite runs at once.', now() - interval '22 days'),
  ('00000000-0000-4000-8000-000000000022', (select id from public.products where slug = 'wizone-desktop'), '00000000-0000-4000-8000-000000000113', 4,
   'My desk has never been this tidy. I would love a height-adjustable stand.', now() - interval '37 days'),
  ('00000000-0000-4000-8000-000000000023', (select id from public.products where slug = 'wizview-27'), '00000000-0000-4000-8000-000000000104', 5,
   'One cable for everything, and the colour matches my prints.', now() - interval '44 days'),
  ('00000000-0000-4000-8000-000000000024', (select id from public.products where slug = 'wizview-ultrawide'), '00000000-0000-4000-8000-000000000105', 5,
   'Editor, terminal and docs side by side. It replaced two monitors.', now() - interval '19 days'),
  ('00000000-0000-4000-8000-000000000025', (select id from public.products where slug = 'wizpad-sketch'), '00000000-0000-4000-8000-000000000108', 5,
   'The closest thing to my paper sketchbook, minus the scanning.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000026', (select id from public.products where slug = 'wiztv-glow-55'), '00000000-0000-4000-8000-000000000111', 5,
   'The light on the wall sounds like a gimmick. It is not. The kids cheer when it comes on.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000027', (select id from public.products where slug = 'wiztv-slim-50'), '00000000-0000-4000-8000-000000000106', 4,
   'Looks great on our old teak cabinet and stays out of the way when it is off.', now() - interval '40 days'),
  ('00000000-0000-4000-8000-000000000028', (select id from public.products where slug = 'wizband'), '00000000-0000-4000-8000-000000000107', 4,
   'Does what I need and I charge it twice a month. Survives the hospital hand-washing too.', now() - interval '25 days'),
  ('00000000-0000-4000-8000-000000000029', (select id from public.products where slug = 'wizwatch-classic'), '00000000-0000-4000-8000-000000000106', 5,
   'People ask which watch brand it is. Then it buzzes and they look again.', now() - interval '21 days'),
  ('00000000-0000-4000-8000-000000000030', (select id from public.products where slug = 'wizwatch-sport'), '00000000-0000-4000-8000-000000000109', 5,
   'I recommend it to every beginner I coach. The training plans are sensible.', now() - interval '15 days'),
  ('00000000-0000-4000-8000-000000000031', (select id from public.products where slug = 'wizsound-air'), '00000000-0000-4000-8000-000000000106', 5,
   'Six hours of writing and no sore ears.', now() - interval '17 days'),
  ('00000000-0000-4000-8000-000000000032', (select id from public.products where slug = 'wizsound-pop'), '00000000-0000-4000-8000-000000000108', 5,
   'The colour is even better in person. I drew them the day they arrived.', now() - interval '20 days'),
  ('00000000-0000-4000-8000-000000000033', (select id from public.products where slug = 'wizsound-heritage'), '00000000-0000-4000-8000-000000000110', 4,
   'Beautifully made. A touch heavy for a full day.', now() - interval '36 days'),
  ('00000000-0000-4000-8000-000000000034', (select id from public.products where slug = 'wizsound-reference'), '00000000-0000-4000-8000-000000000110', 5,
   'I check every mix on these now. Nothing hides.', now() - interval '46 days'),
  ('00000000-0000-4000-8000-000000000035', (select id from public.products where slug = 'wizsound-shelf'), '00000000-0000-4000-8000-000000000111', 5,
   'They fill the living room without trying.', now() - interval '28 days'),
  ('00000000-0000-4000-8000-000000000036', (select id from public.products where slug = 'wizmic-studio'), '00000000-0000-4000-8000-000000000110', 5,
   'Two guests, one garage, a main road full of horns outside. You hear the guests.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000037', (select id from public.products where slug = 'wizhome-speaker'), '00000000-0000-4000-8000-000000000111', 4,
   'Hears me over the pressure cooker and over two children, which is the harder test.', now() - interval '32 days'),
  ('00000000-0000-4000-8000-000000000038', (select id from public.products where slug = 'wizhome-thermostat'), '00000000-0000-4000-8000-000000000112', 5,
   'Our electricity bill dropped in the first month, in a Jaipur summer, in a house with half its windows out.', now() - interval '24 days'),
  ('00000000-0000-4000-8000-000000000039', (select id from public.products where slug = 'wizhome-vacuum'), '00000000-0000-4000-8000-000000000111', 5,
   'The kids named it Chintu. That says enough.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000040', (select id from public.products where slug = 'wizhome-lamp'), '00000000-0000-4000-8000-000000000106', 4,
   'My eyes are less tired at night. I now know exactly how late I write.', now() - interval '34 days'),
  ('00000000-0000-4000-8000-000000000041', (select id from public.products where slug = 'wizhome-pendant'), '00000000-0000-4000-8000-000000000112', 5,
   'Three of these over the kitchen counter. The first thing visitors mention.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000042', (select id from public.products where slug = 'wizhome-starter'), '00000000-0000-4000-8000-000000000111', 4,
   'Working in ten minutes, as promised.', now() - interval '41 days'),
  ('00000000-0000-4000-8000-000000000043', (select id from public.products where slug = 'wiznet-router'), '00000000-0000-4000-8000-000000000112', 4,
   'Thick old walls and still no dead spot under the staircase.', now() - interval '29 days'),
  ('00000000-0000-4000-8000-000000000044', (select id from public.products where slug = 'wizkeys-mechanical'), '00000000-0000-4000-8000-000000000105', 5,
   'I own five keyboards. This is the one plugged in.', now() - interval '16 days'),
  ('00000000-0000-4000-8000-000000000045', (select id from public.products where slug = 'wizkeys-full'), '00000000-0000-4000-8000-000000000107', 4,
   'Simple and quiet. Good for a shared hostel room at 2 am.', now() - interval '47 days'),
  ('00000000-0000-4000-8000-000000000046', (select id from public.products where slug = 'wizcharge-65'), '00000000-0000-4000-8000-000000000115', 5,
   'I travel with one plug now.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000047', (select id from public.products where slug = 'wizpack-daily'), '00000000-0000-4000-8000-000000000107', 5,
   'Survived a whole Lucknow monsoon. Laptop, lab coat and tiffin, all dry.', now() - interval '18 days'),
  ('00000000-0000-4000-8000-000000000048', (select id from public.products where slug = 'wizpack-leather'), '00000000-0000-4000-8000-000000000108', 5,
   'I get asked about it weekly. It looks better with every scratch.', now() - interval '35 days'),
  ('00000000-0000-4000-8000-000000000049', (select id from public.products where slug = 'wizrig-tower'), '00000000-0000-4000-8000-000000000114', 5,
   'Every game on ultra, and it streams at the same time. The glow is a bonus.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000050', (select id from public.products where slug = 'wizbook-storm'), '00000000-0000-4000-8000-000000000114', 4,
   'Fast and gorgeous. The fans are audible in big games.', now() - interval '26 days'),
  ('00000000-0000-4000-8000-000000000051', (select id from public.products where slug = 'wizplay-controller'), '00000000-0000-4000-8000-000000000114', 5,
   'The best controller I have used at this price.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000052', (select id from public.products where slug = 'wizvision-vr'), '00000000-0000-4000-8000-000000000105', 5,
   'My parents visited for a weekend and would not give it back.', now() - interval '19 days'),
  ('00000000-0000-4000-8000-000000000053', (select id from public.products where slug = 'wizmouse-pro'), '00000000-0000-4000-8000-000000000114', 5,
   'Light as air. My aim has no more excuses.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000054', (select id from public.products where slug = 'wizkeys-colour'), '00000000-0000-4000-8000-000000000113', 5,
   'Cheers up my whole desk. The yellow key is my favourite.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000055', (select id from public.products where slug = 'wizfly-explorer'), '00000000-0000-4000-8000-000000000115', 5,
   'Rock steady over the Konkan coast in proper wind.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000056', (select id from public.products where slug = 'wizfly-mini'), '00000000-0000-4000-8000-000000000115', 4,
   'So easy to fly, and it fits in a jacket. Watch it in strong wind.', now() - interval '17 days'),
  ('00000000-0000-4000-8000-000000000057', (select id from public.products where slug = 'wizlens-35'), '00000000-0000-4000-8000-000000000104', 5,
   'It has not left my camera.', now() - interval '28 days')
on conflict do nothing;

insert into public.reviews (id, product_id, user_id, rating, comment, created_at) values
  ('00000000-0000-4000-8000-000000000058', (select id from public.products where slug = 'wizbeam'), '00000000-0000-4000-8000-000000000111', 5,
   'We gave up the sofa and moved the whole family to the terrace wall. Neighbours now ask what is playing.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000059', (select id from public.products where slug = 'wizbeam'), '00000000-0000-4000-8000-000000000106', 4,
   'Lovely picture after dark. In daylight you will want the curtains shut.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000060', (select id from public.products where slug = 'wizbuds-neon'), '00000000-0000-4000-8000-000000000114', 5,
   'My chat noticed them before my new haircut.', now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000061', (select id from public.products where slug = 'wizsound-candy'), '00000000-0000-4000-8000-000000000108', 4,
   'Bought them for the colour, kept them for the sound. My niece has since taken them.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000062', (select id from public.products where slug = 'wizbook-studio-14'), '00000000-0000-4000-8000-000000000113', 5,
   'The blacks are properly black. I redid a whole colour palette because of this screen.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000063', (select id from public.products where slug = 'wizbook-studio-14'), '00000000-0000-4000-8000-000000000104', 4,
   'Superb for editing on location. I wish it had a card slot.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000064', (select id from public.products where slug = 'wizphone-colour'), '00000000-0000-4000-8000-000000000107', 5,
   'Two days on one charge, through two night shifts. The yellow is very cheering at 4 am.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000065', (select id from public.products where slug = 'wizfly-swift'), '00000000-0000-4000-8000-000000000115', 5,
   'Threads through trees I would not walk through.', now() - interval '3 days'),
  ('00000000-0000-4000-8000-000000000066', (select id from public.products where slug = 'wizkeys-slim'), '00000000-0000-4000-8000-000000000106', 4,
   'Lives in my jacket. I have written on trains, on steps and once on a ferry.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000067', (select id from public.products where slug = 'wizhome-halo'), '00000000-0000-4000-8000-000000000112', 5,
   'Hung it over the dining table. Dinner now lasts an hour longer.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000068', (select id from public.products where slug = 'wizbuds-night'), '00000000-0000-4000-8000-000000000109', 5,
   'I coach at 5 am, so sleep matters. The rain sound is almost as good as our real rain.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000069', (select id from public.products where slug = 'wizplay-retro'), '00000000-0000-4000-8000-000000000114', 5,
   'I own a tower with sixteen gigs of graphics memory and I have played nothing but this all week.', now() - interval '2 days'),
  ('00000000-0000-4000-8000-000000000070', (select id from public.products where slug = 'wizvision-lite'), '00000000-0000-4000-8000-000000000111', 4,
   'The kids are in space. The living room is quiet. Worth every rupee.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000071', (select id from public.products where slug = 'wizkeys-glow'), '00000000-0000-4000-8000-000000000114', 4,
   'Fast and bright. The space bar is a little loud.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000072', (select id from public.products where slug = 'wizmouse-feather'), '00000000-0000-4000-8000-000000000105', 4,
   'Light, simple, and my palm stays cool in April.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000073', (select id from public.products where slug = 'wizrig-graphics'), '00000000-0000-4000-8000-000000000114', 5,
   'Fitted in ten minutes. Everything on ultra, fans barely turn.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000074', (select id from public.products where slug = 'wizphone-mini'), '00000000-0000-4000-8000-000000000104', 5,
   'Finally, a phone I can use while holding a camera in the other hand.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000075', (select id from public.products where slug = 'wizbook-go-13'), '00000000-0000-4000-8000-000000000107', 4,
   'My roommate bought one after borrowing mine. Light, quick, and it fits beside the tiffin.', now() - interval '14 days'),
  ('00000000-0000-4000-8000-000000000076', (select id from public.products where slug = 'wizpad-go'), '00000000-0000-4000-8000-000000000111', 4,
   'Survived a flight with two children. Kids mode is very well done.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000077', (select id from public.products where slug = 'wizview-24'), '00000000-0000-4000-8000-000000000105', 4,
   'My second screen for logs. The window behind me no longer glares back.', now() - interval '15 days'),
  ('00000000-0000-4000-8000-000000000078', (select id from public.products where slug = 'wizsound-quiet'), '00000000-0000-4000-8000-000000000110', 5,
   'I take these on trains to listen back to edits. The train simply goes away.', now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000079', (select id from public.products where slug = 'wizbuds-wired'), '00000000-0000-4000-8000-000000000103', 5,
   'I keep three pairs at the repair bench. Nothing else there has never needed repairing.', now() - interval '16 days'),
  ('00000000-0000-4000-8000-000000000080', (select id from public.products where slug = 'wizcam-retro'), '00000000-0000-4000-8000-000000000104', 5,
   'The dials make me think before I press. I take fewer photos and keep more.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000081', (select id from public.products where slug = 'wizlens-85'), '00000000-0000-4000-8000-000000000104', 5,
   'Every portrait since January has been on this.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000082', (select id from public.products where slug = 'wizhome-mini'), '00000000-0000-4000-8000-000000000113', 4,
   'Small enough to forget, until you need a timer.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000083', (select id from public.products where slug = 'wizband-pro'), '00000000-0000-4000-8000-000000000109', 4,
   'I leave my phone in the car now. GPS takes a minute to settle in the hills.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000084', (select id from public.products where slug = 'wizwatch-heritage'), '00000000-0000-4000-8000-000000000112', 5,
   'My grandfather wore a watch like this. His did not tell him to stand up.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000085', (select id from public.products where slug = 'wizcharge-pad'), '00000000-0000-4000-8000-000000000115', 4,
   'Good on a hotel nightstand. Snaps on in the dark.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000086', (select id from public.products where slug = 'wizcase-carbon'), '00000000-0000-4000-8000-000000000107', 4,
   'Dropped it down a flight of hospital stairs. Phone fine, pride less so.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000087', (select id from public.products where slug = 'wizcable'), '00000000-0000-4000-8000-000000000108', 5,
   'It is a cable. It works. I bought four.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000088', (select id from public.products where slug = 'wiztune'), '00000000-0000-4000-8000-000000000110', 5,
   'I cut episode 49 in this. The noise clean-up took out an entire auto rickshaw.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000089', (select id from public.products where slug = 'wizcode'), '00000000-0000-4000-8000-000000000105', 5,
   'Opens before I have finished clicking. I have strong opinions about editors and I have run out.', now() - interval '9 days')
on conflict do nothing;

insert into public.reviews (id, product_id, user_id, rating, comment, created_at) values
  ('00000000-0000-4000-8000-000000000090', (select id from public.products where slug = 'wizsofa'), '00000000-0000-4000-8000-000000000111', 5,
   'Two kids, one sofa, remember? This is the sofa. The covers have been washed four times and still look new.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000091', (select id from public.products where slug = 'wizsofa'), '00000000-0000-4000-8000-000000000123', 5,
   'It sits by the changing room in my shop. People come for a shirt and stay for an hour.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000092', (select id from public.products where slug = 'wizbrew-espresso'), '00000000-0000-4000-8000-000000000116', 5,
   'We make about eighty cups a day on it. I changed a seal myself in five minutes, with a spare Sana posted to me.', now() - interval '14 days'),
  ('00000000-0000-4000-8000-000000000093', (select id from public.products where slug = 'wizbrew-espresso'), '00000000-0000-4000-8000-000000000106', 4,
   'Chapter nine was written entirely on this. A little loud when it grinds.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000094', (select id from public.products where slug = 'wizstrum'), '00000000-0000-4000-8000-000000000117', 5,
   'My granddaughter chose the colour. After a hundred days I can play three songs, and one of them on purpose.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000095', (select id from public.products where slug = 'wiztent'), '00000000-0000-4000-8000-000000000122', 5,
   'I have put up a lot of tents in a lot of wind. This one went up first and came down last.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000096', (select id from public.products where slug = 'wiztent'), '00000000-0000-4000-8000-000000000115', 4,
   'Four minutes is honest. I would like one more pocket inside.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000097', (select id from public.products where slug = 'wizride-colour'), '00000000-0000-4000-8000-000000000118', 5,
   'We rent six of these. Nothing has gone wrong, which is bad for my repair shop.', now() - interval '15 days'),
  ('00000000-0000-4000-8000-000000000098', (select id from public.products where slug = 'wizride-colour'), '00000000-0000-4000-8000-000000000108', 5,
   'Bought it because it looks like one of my drawings. It rides like one too.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000099', (select id from public.products where slug = 'wizboard'), '00000000-0000-4000-8000-000000000114', 5,
   'I leave my chair now. My mother has written to say thank you.', now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000100', (select id from public.products where slug = 'wizfridge-retro'), '00000000-0000-4000-8000-000000000119', 5,
   'Nine hours without power last week and the butter did not notice.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000101', (select id from public.products where slug = 'wizfit-set'), '00000000-0000-4000-8000-000000000121', 5,
   'I send new students here. It is everything they need and nothing they will hang shirts on.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000102', (select id from public.products where slug = 'wizfit-set'), '00000000-0000-4000-8000-000000000107', 4,
   'Fits under a hostel bed. The 30-day plan took me 41 days and that is fine.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000103', (select id from public.products where slug = 'wizseat-lounge'), '00000000-0000-4000-8000-000000000106', 5,
   'I sat down to read one page. It is now Thursday.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000104', (select id from public.products where slug = 'wizviolin'), '00000000-0000-4000-8000-000000000110', 5,
   'Borrowed it for a session and the player asked where I had found it. In tune out of the case.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000105', (select id from public.products where slug = 'wizpot'), '00000000-0000-4000-8000-000000000119', 5,
   'The crust on my sourdough went up a grade. I bake in four of these every morning.', now() - interval '16 days'),
  ('00000000-0000-4000-8000-000000000106', (select id from public.products where slug = 'wizpot'), '00000000-0000-4000-8000-000000000112', 5,
   'My grandmother inspected it, lifted it, and nodded. There is no higher review.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000107', (select id from public.products where slug = 'wizride-trail'), '00000000-0000-4000-8000-000000000118', 5,
   'Took it up to Kasauli with full bags. The gears are low enough for a man who likes parathas.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000108', (select id from public.products where slug = 'wizpack-canvas'), '00000000-0000-4000-8000-000000000122', 5,
   'It has been rained on, sat on and carried by a horse. It looks better than I do.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000109', (select id from public.products where slug = 'wizstrum-electric'), '00000000-0000-4000-8000-000000000110', 5,
   'Warm, steady and it stays in tune through a whole set.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000110', (select id from public.products where slug = 'wizseat-shell'), '00000000-0000-4000-8000-000000000116', 4,
   'Thirty-six of these in the café. Ten seconds each to clean, and yes, I have timed it.', now() - interval '18 days'),
  ('00000000-0000-4000-8000-000000000111', (select id from public.products where slug = 'wizkettle'), '00000000-0000-4000-8000-000000000103', 5,
   'We sell many clever things. This is the one I took home.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000112', (select id from public.products where slug = 'wizroll'), '00000000-0000-4000-8000-000000000115', 4,
   'Quiet wheels, which hotel corridors appreciate at 4 am.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000113', (select id from public.products where slug = 'wizpiano-88'), '00000000-0000-4000-8000-000000000117', 5,
   'My wife plays. I listen, with great relief. The headphones are for when it is my turn.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000114', (select id from public.products where slug = 'wizride-city'), '00000000-0000-4000-8000-000000000113', 5,
   'I ride to work in a kurta and arrive looking like a person.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000115', (select id from public.products where slug = 'wizwardrobe'), '00000000-0000-4000-8000-000000000123', 5,
   'Holds a whole season. The carpenter was here for an hour and left no dust.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000116', (select id from public.products where slug = 'wizflask'), '00000000-0000-4000-8000-000000000109', 5,
   'Cold water at the top of a hill, five hours later. I have ordered one for each of my runners.', now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000117', (select id from public.products where slug = 'wizlift'), '00000000-0000-4000-8000-000000000121', 4,
   'Solid, quiet, and my plants are safe.', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000118', (select id from public.products where slug = 'wizdrum-kit'), '00000000-0000-4000-8000-000000000114', 4,
   'Sounds huge. The quiet pads saved my lease.', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000119', (select id from public.products where slug = 'wizblend'), '00000000-0000-4000-8000-000000000111', 5,
   'Mango season has never been so loud, or so short.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000120', (select id from public.products where slug = 'wizseat-stool'), '00000000-0000-4000-8000-000000000120', 5,
   'I make these, so I may be biased. I also sit on one all day.', now() - interval '15 days'),
  ('00000000-0000-4000-8000-000000000121', (select id from public.products where slug = 'wizseat-stool'), '00000000-0000-4000-8000-000000000116', 5,
   'Four at the counter. One regular now calls his "the office".', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000122', (select id from public.products where slug = 'wizshades'), '00000000-0000-4000-8000-000000000104', 4,
   'Light, and they do not leave marks on my nose in wedding photos.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000123', (select id from public.products where slug = 'wizmat'), '00000000-0000-4000-8000-000000000121', 5,
   'A terrace in Kerala in May is a slippery place. I did not slip.', now() - interval '11 days'),
  ('00000000-0000-4000-8000-000000000124', (select id from public.products where slug = 'wizride-carbon'), '00000000-0000-4000-8000-000000000118', 5,
   'I have built bikes for twenty years and I still walked around this one twice.', now() - interval '10 days'),
  ('00000000-0000-4000-8000-000000000125', (select id from public.products where slug = 'wizcups'), '00000000-0000-4000-8000-000000000116', 5,
   'Customers ask if they can buy the cup. I now send them here.', now() - interval '13 days'),
  ('00000000-0000-4000-8000-000000000126', (select id from public.products where slug = 'wizclock'), '00000000-0000-4000-8000-000000000113', 4,
   'Silent, readable, done. The kind of design I like.', now() - interval '8 days'),
  ('00000000-0000-4000-8000-000000000127', (select id from public.products where slug = 'wizfold'), '00000000-0000-4000-8000-000000000105', 5,
   'Replaced a wallet the size of a sandwich.', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000128', (select id from public.products where slug = 'wizpull-bands'), '00000000-0000-4000-8000-000000000109', 5,
   'In every race bag I pack. Good knees are made on the living room door.', now() - interval '9 days')
on conflict do nothing;

-- Community ---------------------------------------------------------------------

insert into public.posts (id, user_id, product_id, title, caption, image_path, created_at) values
  ('00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000115', (select id from public.products where slug = 'wizfly-mini'), 'Goa before breakfast',
   'Up at five, no wind, nobody on the sand except two dogs and me. Flown out over the water, well clear of people, with the zoom doing the work.',
   'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=75&auto=format&fit=crop', now() - interval '30 hours'),
  ('00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000104', (select id from public.products where slug = 'wizphone-vision'), 'Rain is a free reflector',
   'The Gateway, two minutes after the rain stopped. No tripod. I held the phone upside down, a finger above a puddle.',
   'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1200&q=75&auto=format&fit=crop', now() - interval '52 hours'),
  ('00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000110', (select id from public.products where slug = 'wizmic-studio'), 'Garage to studio, one year on',
   'Twelve months ago this was a scooter and paint tins. Episode 50 goes out on Friday.',
   'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=75&auto=format&fit=crop', now() - interval '74 hours'),
  ('00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000102', null, 'What should we put on the shelf next?',
   'I am planning the summer range this week. Tell me the one thing you wish we sold, and what is wrong with the version you have now.',
   null, now() - interval '96 hours'),
  ('00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000109', (select id from public.products where slug = 'wizwatch-sport'), 'Stairs count',
   'No hills nearby? Find stairs. Six rounds, walk down, and stop while you still like it. The watch counts the climb for you.',
   'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&q=75&auto=format&fit=crop', now() - interval '118 hours'),
  ('00000000-0000-4000-8000-000000000206', '00000000-0000-4000-8000-000000000112', (select id from public.products where slug = 'wizhome-pendant'), 'First finished room',
   'Eight months of dust and one room is done. Lights warm up at sunset without anybody touching a switch.',
   'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=75&auto=format&fit=crop', now() - interval '142 hours'),
  ('00000000-0000-4000-8000-000000000207', '00000000-0000-4000-8000-000000000108', (select id from public.products where slug = 'wizpad-sketch'), 'Paint first, tablet second',
   'I still start with real paint, then finish on the Sketch. The mess gives me ideas and the undo button saves my evening.',
   'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=75&auto=format&fit=crop', now() - interval '166 hours'),
  ('00000000-0000-4000-8000-000000000208', '00000000-0000-4000-8000-000000000114', (select id from public.products where slug = 'wizrig-tower'), 'Tower or laptop?',
   'I have both and people keep asking. The Tower for ultra settings and streaming. The Storm if you ever leave your room. I live in Bengaluru traffic, so: Tower.',
   null, now() - interval '190 hours'),
  ('00000000-0000-4000-8000-000000000209', '00000000-0000-4000-8000-000000000113', (select id from public.products where slug = 'wizkeys-colour'), 'One in, one out',
   'My desk rule: nothing new arrives until something leaves. The colourful keyboard cost me a lamp, two mugs and a stapler.',
   'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=75&auto=format&fit=crop', now() - interval '215 hours'),
  ('00000000-0000-4000-8000-000000000210', '00000000-0000-4000-8000-000000000107', (select id from public.products where slug = 'wizpad-ultra'), 'Anatomy, week nine',
   'Borrowed my roommate’s WizPad Ultra to draw this until I could do it with my eyes shut. Saving up for my own.',
   'https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=1200&q=75&auto=format&fit=crop', now() - interval '262 hours'),
  ('00000000-0000-4000-8000-000000000211', '00000000-0000-4000-8000-000000000111', (select id from public.products where slug = 'wiztv-glow-55'), 'Friday film night, rules',
   'Rule 1: phones in the basket. Rule 2: whoever chose the film makes the popcorn. Rule 3: Chintu the vacuum cleans up after.',
   'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=75&auto=format&fit=crop', now() - interval '310 hours'),
  ('00000000-0000-4000-8000-000000000212', '00000000-0000-4000-8000-000000000105', (select id from public.products where slug = 'wizkeys-mechanical'), 'Four hours, no notifications',
   'I turned everything off and finished a week of work before lunch. Suspicious.',
   'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=1200&q=75&auto=format&fit=crop', now() - interval '356 hours'),
  ('00000000-0000-4000-8000-000000000213', '00000000-0000-4000-8000-000000000103', null, 'Bring us your dead gadgets',
   'We take back anything with a plug or a battery, whoever made it. What works gets repaired and donated. What does not gets stripped for parts, like these.',
   'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=1200&q=75&auto=format&fit=crop', now() - interval '404 hours'),
  ('00000000-0000-4000-8000-000000000214', '00000000-0000-4000-8000-000000000106', (select id from public.products where slug = 'wizsound-air'), 'Analogue morning',
   'First hour of the day: paper, filter coffee, headphones on with nothing playing. The quiet is the point.',
   'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&q=75&auto=format&fit=crop', now() - interval '452 hours'),
  ('00000000-0000-4000-8000-000000000215', '00000000-0000-4000-8000-000000000115', (select id from public.products where slug = 'wizfly-explorer'), 'Four seasons in one battery',
   'Took off in sunshine, filmed through cloud, landed in hail. 34 minutes on the box, 29 with me shouting at the sky.',
   'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=75&auto=format&fit=crop', now() - interval '500 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000201', null, '00000000-0000-4000-8000-000000000104', 'The colour of that water! What time was this exactly?', now() - interval '28 hours'),
  ('00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000201', null, '00000000-0000-4000-8000-000000000101', 'This is our new wallpaper at the office. May we feature it in the journal?', now() - interval '24 hours'),
  ('00000000-0000-4000-8000-000000000306', '00000000-0000-4000-8000-000000000201', null, '00000000-0000-4000-8000-000000000108', 'I live forty minutes away and have never seen it look like this. Rude.', now() - interval '20 hours'),
  ('00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000202', null, '00000000-0000-4000-8000-000000000115', 'Handheld?! That is absurd.', now() - interval '50 hours'),
  ('00000000-0000-4000-8000-000000000309', '00000000-0000-4000-8000-000000000202', null, '00000000-0000-4000-8000-000000000107', 'Is the Vision worth it over the Lite if I mostly photograph lecture slides?', now() - interval '44 hours'),
  ('00000000-0000-4000-8000-000000000312', '00000000-0000-4000-8000-000000000203', null, '00000000-0000-4000-8000-000000000114', 'That wall of guitars. Which one gets played?', now() - interval '73 hours'),
  ('00000000-0000-4000-8000-000000000314', '00000000-0000-4000-8000-000000000203', null, '00000000-0000-4000-8000-000000000108', 'Congratulations on 50! Your show got me through a book deadline.', now() - interval '66 hours'),
  ('00000000-0000-4000-8000-000000000315', '00000000-0000-4000-8000-000000000203', null, '00000000-0000-4000-8000-000000000103', 'Fifty episodes and the arm still holds. If the spring ever loosens, there is a small screw under the cap.', now() - interval '60 hours'),
  ('00000000-0000-4000-8000-000000000317', '00000000-0000-4000-8000-000000000204', null, '00000000-0000-4000-8000-000000000112', 'A fan regulator that does not hum. Mine sounds like a mixer grinder at 2 am.', now() - interval '95 hours'),
  ('00000000-0000-4000-8000-000000000319', '00000000-0000-4000-8000-000000000204', null, '00000000-0000-4000-8000-000000000105', 'A keyboard with a volume knob.', now() - interval '92 hours'),
  ('00000000-0000-4000-8000-000000000322', '00000000-0000-4000-8000-000000000204', null, '00000000-0000-4000-8000-000000000109', 'A head torch that does not bounce.', now() - interval '88 hours'),
  ('00000000-0000-4000-8000-000000000325', '00000000-0000-4000-8000-000000000204', null, '00000000-0000-4000-8000-000000000111', 'A remote that beeps when it is under the sofa.', now() - interval '80 hours'),
  ('00000000-0000-4000-8000-000000000326', '00000000-0000-4000-8000-000000000205', null, '00000000-0000-4000-8000-000000000107', 'The hospital has nine floors. I have been training this whole time.', now() - interval '117 hours'),
  ('00000000-0000-4000-8000-000000000328', '00000000-0000-4000-8000-000000000205', null, '00000000-0000-4000-8000-000000000106', 'Stop while you still like it is also good writing advice.', now() - interval '110 hours'),
  ('00000000-0000-4000-8000-000000000329', '00000000-0000-4000-8000-000000000206', null, '00000000-0000-4000-8000-000000000111', 'That yellow chair!', now() - interval '141 hours'),
  ('00000000-0000-4000-8000-000000000331', '00000000-0000-4000-8000-000000000206', null, '00000000-0000-4000-8000-000000000113', 'The empty wall is the best part. Keep it empty.', now() - interval '133 hours'),
  ('00000000-0000-4000-8000-000000000332', '00000000-0000-4000-8000-000000000206', null, '00000000-0000-4000-8000-000000000103', 'If the sunset scene drifts as the days get longer, set it to follow your location and it will keep up.', now() - interval '130 hours'),
  ('00000000-0000-4000-8000-000000000334', '00000000-0000-4000-8000-000000000207', null, '00000000-0000-4000-8000-000000000113', 'Do you photograph the paint or scan it?', now() - interval '165 hours'),
  ('00000000-0000-4000-8000-000000000336', '00000000-0000-4000-8000-000000000207', null, '00000000-0000-4000-8000-000000000104', 'Morning window or afternoon window? Asking professionally.', now() - interval '160 hours'),
  ('00000000-0000-4000-8000-000000000338', '00000000-0000-4000-8000-000000000208', null, '00000000-0000-4000-8000-000000000105', 'How loud is the Tower next to a microphone?', now() - interval '189 hours'),
  ('00000000-0000-4000-8000-000000000340', '00000000-0000-4000-8000-000000000208', null, '00000000-0000-4000-8000-000000000110', 'As someone who listens for a living: put it under the desk, on felt.', now() - interval '180 hours'),
  ('00000000-0000-4000-8000-000000000341', '00000000-0000-4000-8000-000000000209', null, '00000000-0000-4000-8000-000000000105', 'I have five keyboards and I feel judged.', now() - interval '214 hours'),
  ('00000000-0000-4000-8000-000000000343', '00000000-0000-4000-8000-000000000209', null, '00000000-0000-4000-8000-000000000106', 'What if the thing that leaves is my motivation?', now() - interval '204 hours'),
  ('00000000-0000-4000-8000-000000000345', '00000000-0000-4000-8000-000000000210', null, '00000000-0000-4000-8000-000000000108', 'As an illustrator: this is genuinely good line work.', now() - interval '261 hours'),
  ('00000000-0000-4000-8000-000000000347', '00000000-0000-4000-8000-000000000210', null, '00000000-0000-4000-8000-000000000102', 'We have a student price. Send the care team a note and Sana will sort you out.', now() - interval '250 hours'),
  ('00000000-0000-4000-8000-000000000349', '00000000-0000-4000-8000-000000000211', null, '00000000-0000-4000-8000-000000000112', 'Chintu has rights too.', now() - interval '309 hours'),
  ('00000000-0000-4000-8000-000000000351', '00000000-0000-4000-8000-000000000211', null, '00000000-0000-4000-8000-000000000101', 'Rule 4: send us the list of films.', now() - interval '298 hours'),
  ('00000000-0000-4000-8000-000000000352', '00000000-0000-4000-8000-000000000212', null, '00000000-0000-4000-8000-000000000106', 'Teach me.', now() - interval '355 hours'),
  ('00000000-0000-4000-8000-000000000354', '00000000-0000-4000-8000-000000000212', null, '00000000-0000-4000-8000-000000000113', 'And a clear desk.', now() - interval '346 hours'),
  ('00000000-0000-4000-8000-000000000356', '00000000-0000-4000-8000-000000000213', null, '00000000-0000-4000-8000-000000000112', 'Even a 1994 cordless phone?', now() - interval '403 hours'),
  ('00000000-0000-4000-8000-000000000359', '00000000-0000-4000-8000-000000000213', null, '00000000-0000-4000-8000-000000000107', 'Do you take single earbuds? Asking for my entire hostel.', now() - interval '390 hours'),
  ('00000000-0000-4000-8000-000000000361', '00000000-0000-4000-8000-000000000214', null, '00000000-0000-4000-8000-000000000108', 'Nothing playing is my favourite album.', now() - interval '451 hours'),
  ('00000000-0000-4000-8000-000000000362', '00000000-0000-4000-8000-000000000214', null, '00000000-0000-4000-8000-000000000110', 'As a producer I should object. I do not.', now() - interval '440 hours'),
  ('00000000-0000-4000-8000-000000000363', '00000000-0000-4000-8000-000000000215', null, '00000000-0000-4000-8000-000000000109', 'So, a normal Tuesday in Meghalaya.', now() - interval '499 hours'),
  ('00000000-0000-4000-8000-000000000365', '00000000-0000-4000-8000-000000000215', null, '00000000-0000-4000-8000-000000000114', 'How does it hold up in that wind?', now() - interval '488 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000115', 'About 07:10. The sun cleared the palms ten minutes earlier.', now() - interval '27 hours'),
  ('00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000104', 'Setting an alarm for my next trip.', now() - interval '26 hours'),
  ('00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000115', 'Yes please!', now() - interval '23 hours'),
  ('00000000-0000-4000-8000-000000000308', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000104', 'My elbow was in the puddle, if we are being honest.', now() - interval '49 hours'),
  ('00000000-0000-4000-8000-000000000310', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000309', '00000000-0000-4000-8000-000000000102', 'Honest answer: no. Keep the Lite and spend the difference on something fun.', now() - interval '43 hours'),
  ('00000000-0000-4000-8000-000000000311', '00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000309', '00000000-0000-4000-8000-000000000107', 'Sold on the honesty.', now() - interval '42 hours'),
  ('00000000-0000-4000-8000-000000000313', '00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000312', '00000000-0000-4000-8000-000000000110', 'The cheapest one, always.', now() - interval '72 hours'),
  ('00000000-0000-4000-8000-000000000316', '00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000315', '00000000-0000-4000-8000-000000000110', 'You just saved me an afternoon. Thank you.', now() - interval '58 hours'),
  ('00000000-0000-4000-8000-000000000318', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000317', '00000000-0000-4000-8000-000000000102', 'Silent regulators are on the list. I have three running at home.', now() - interval '94 hours'),
  ('00000000-0000-4000-8000-000000000320', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000319', '00000000-0000-4000-8000-000000000113', 'Seconded. In cream, please.', now() - interval '91 hours'),
  ('00000000-0000-4000-8000-000000000321', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000319', '00000000-0000-4000-8000-000000000114', 'Thirded. Any colour that glows.', now() - interval '90 hours'),
  ('00000000-0000-4000-8000-000000000323', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000322', '00000000-0000-4000-8000-000000000102', 'Do you want to test two for us?', now() - interval '86 hours'),
  ('00000000-0000-4000-8000-000000000324', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000322', '00000000-0000-4000-8000-000000000109', 'I have never typed yes faster.', now() - interval '85 hours'),
  ('00000000-0000-4000-8000-000000000327', '00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000326', '00000000-0000-4000-8000-000000000109', 'You are ready for a mountain.', now() - interval '116 hours'),
  ('00000000-0000-4000-8000-000000000330', '00000000-0000-4000-8000-000000000206', '00000000-0000-4000-8000-000000000329', '00000000-0000-4000-8000-000000000112', 'Rescued off a kabadiwala’s cart and reupholstered. Badly, but do not zoom in.', now() - interval '140 hours'),
  ('00000000-0000-4000-8000-000000000333', '00000000-0000-4000-8000-000000000206', '00000000-0000-4000-8000-000000000332', '00000000-0000-4000-8000-000000000112', 'Done. Thank you!', now() - interval '128 hours'),
  ('00000000-0000-4000-8000-000000000335', '00000000-0000-4000-8000-000000000207', '00000000-0000-4000-8000-000000000334', '00000000-0000-4000-8000-000000000108', 'Photograph, next to a window. Good enough for colour.', now() - interval '164 hours'),
  ('00000000-0000-4000-8000-000000000337', '00000000-0000-4000-8000-000000000207', '00000000-0000-4000-8000-000000000336', '00000000-0000-4000-8000-000000000108', 'Morning. I knew you would ask.', now() - interval '158 hours'),
  ('00000000-0000-4000-8000-000000000339', '00000000-0000-4000-8000-000000000208', '00000000-0000-4000-8000-000000000338', '00000000-0000-4000-8000-000000000114', 'My viewers have never mentioned it, and they mention everything.', now() - interval '188 hours'),
  ('00000000-0000-4000-8000-000000000342', '00000000-0000-4000-8000-000000000209', '00000000-0000-4000-8000-000000000341', '00000000-0000-4000-8000-000000000113', 'Four too many. I counted.', now() - interval '213 hours'),
  ('00000000-0000-4000-8000-000000000344', '00000000-0000-4000-8000-000000000209', '00000000-0000-4000-8000-000000000343', '00000000-0000-4000-8000-000000000113', 'Then you may keep the mug.', now() - interval '203 hours'),
  ('00000000-0000-4000-8000-000000000346', '00000000-0000-4000-8000-000000000210', '00000000-0000-4000-8000-000000000345', '00000000-0000-4000-8000-000000000107', 'As a student: please write that on my exam.', now() - interval '260 hours'),
  ('00000000-0000-4000-8000-000000000348', '00000000-0000-4000-8000-000000000210', '00000000-0000-4000-8000-000000000347', '00000000-0000-4000-8000-000000000107', 'You are joking. Thank you!', now() - interval '248 hours'),
  ('00000000-0000-4000-8000-000000000350', '00000000-0000-4000-8000-000000000211', '00000000-0000-4000-8000-000000000349', '00000000-0000-4000-8000-000000000111', 'Chintu gets the crumbs. It is a fair deal.', now() - interval '308 hours'),
  ('00000000-0000-4000-8000-000000000353', '00000000-0000-4000-8000-000000000212', '00000000-0000-4000-8000-000000000352', '00000000-0000-4000-8000-000000000105', 'Phone in another room. That is the entire method.', now() - interval '354 hours'),
  ('00000000-0000-4000-8000-000000000355', '00000000-0000-4000-8000-000000000212', '00000000-0000-4000-8000-000000000354', '00000000-0000-4000-8000-000000000105', 'There it is.', now() - interval '345 hours'),
  ('00000000-0000-4000-8000-000000000357', '00000000-0000-4000-8000-000000000213', '00000000-0000-4000-8000-000000000356', '00000000-0000-4000-8000-000000000103', 'Especially a 1994 cordless phone.', now() - interval '402 hours'),
  ('00000000-0000-4000-8000-000000000358', '00000000-0000-4000-8000-000000000213', '00000000-0000-4000-8000-000000000356', '00000000-0000-4000-8000-000000000112', 'On its way.', now() - interval '401 hours'),
  ('00000000-0000-4000-8000-000000000360', '00000000-0000-4000-8000-000000000213', '00000000-0000-4000-8000-000000000359', '00000000-0000-4000-8000-000000000103', 'We do. Post them in any small box.', now() - interval '388 hours'),
  ('00000000-0000-4000-8000-000000000364', '00000000-0000-4000-8000-000000000215', '00000000-0000-4000-8000-000000000363', '00000000-0000-4000-8000-000000000115', 'I am coming to visit and I am bringing a towel.', now() - interval '498 hours'),
  ('00000000-0000-4000-8000-000000000366', '00000000-0000-4000-8000-000000000215', '00000000-0000-4000-8000-000000000365', '00000000-0000-4000-8000-000000000115', 'Better than I did.', now() - interval '486 hours')
on conflict do nothing;

insert into public.posts (id, user_id, product_id, title, caption, image_path, created_at) values
  ('00000000-0000-4000-8000-000000000216', '00000000-0000-4000-8000-000000000115', (select id from public.products where slug = 'wizfly-swift'), 'Above the clouds, briefly',
   'Took the Swift up a hill road in Meghalaya to see what was on top of the fog. More hills. Nina, you did warn me.',
   'https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=1200&q=75&auto=format&fit=crop', now() - interval '9 hours'),
  ('00000000-0000-4000-8000-000000000217', '00000000-0000-4000-8000-000000000113', (select id from public.products where slug = 'wizbook-studio-14'), 'The city does the lighting',
   'Late one, lamp off. Turns out Kolkata at night is a very good desk lamp and it costs nothing.',
   'https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?w=1200&q=75&auto=format&fit=crop', now() - interval '15 hours'),
  ('00000000-0000-4000-8000-000000000218', '00000000-0000-4000-8000-000000000110', (select id from public.products where slug = 'wizsound-heritage'), 'Saturday, box by box',
   'Every Saturday I buy one record I know nothing about. The rule is that I have to play both sides before I judge it.',
   'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=1200&q=75&auto=format&fit=crop', now() - interval '21 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000367', '00000000-0000-4000-8000-000000000216', null, '00000000-0000-4000-8000-000000000109', 'I did. Did you bring the towel?', now() - interval '8 hours'),
  ('00000000-0000-4000-8000-000000000369', '00000000-0000-4000-8000-000000000216', null, '00000000-0000-4000-8000-000000000112', 'I would hang this in the finished room.', now() - interval '6 hours'),
  ('00000000-0000-4000-8000-000000000370', '00000000-0000-4000-8000-000000000217', null, '00000000-0000-4000-8000-000000000105', 'Clear desk, one laptop, headphones. I feel personally addressed.', now() - interval '14 hours'),
  ('00000000-0000-4000-8000-000000000372', '00000000-0000-4000-8000-000000000217', null, '00000000-0000-4000-8000-000000000102', 'We sell a desk lamp, for the record.', now() - interval '12 hours'),
  ('00000000-0000-4000-8000-000000000374', '00000000-0000-4000-8000-000000000218', null, '00000000-0000-4000-8000-000000000106', 'What was the worst one?', now() - interval '20 hours'),
  ('00000000-0000-4000-8000-000000000376', '00000000-0000-4000-8000-000000000218', null, '00000000-0000-4000-8000-000000000101', 'Please write this up for the journal.', now() - interval '17 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000368', '00000000-0000-4000-8000-000000000216', '00000000-0000-4000-8000-000000000367', '00000000-0000-4000-8000-000000000115', 'I brought two. Both are wet.', now() - interval '7 hours'),
  ('00000000-0000-4000-8000-000000000371', '00000000-0000-4000-8000-000000000217', '00000000-0000-4000-8000-000000000370', '00000000-0000-4000-8000-000000000113', 'Four keyboards to go, Dev.', now() - interval '13 hours'),
  ('00000000-0000-4000-8000-000000000373', '00000000-0000-4000-8000-000000000217', '00000000-0000-4000-8000-000000000372', '00000000-0000-4000-8000-000000000113', 'And I own it. It has the night off.', now() - interval '11 hours'),
  ('00000000-0000-4000-8000-000000000375', '00000000-0000-4000-8000-000000000218', '00000000-0000-4000-8000-000000000374', '00000000-0000-4000-8000-000000000110', 'Two sides of a man describing trains. I loved it.', now() - interval '19 hours')
on conflict do nothing;

insert into public.posts (id, user_id, product_id, title, caption, image_path, created_at) values
  ('00000000-0000-4000-8000-000000000219', '00000000-0000-4000-8000-000000000116', (select id from public.products where slug = 'wizbrew-espresso'), 'The first three cups of the day',
   'Nine tables, one machine and a queue by eight. The first cup is always for whoever swept the floor.',
   'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=75&auto=format&fit=crop', now() - interval '3 hours'),
  ('00000000-0000-4000-8000-000000000220', '00000000-0000-4000-8000-000000000118', (select id from public.products where slug = 'wizride-trail'), 'Kasauli, slowly',
   'Sixty kilometres, most of them up. Stopped for parathas twice, which is why it took all day. Sunday ride leaves at six if you are near Chandigarh.',
   'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=1200&q=75&auto=format&fit=crop', now() - interval '6 hours'),
  ('00000000-0000-4000-8000-000000000221', '00000000-0000-4000-8000-000000000122', (select id from public.products where slug = 'wizpack-canvas'), 'Office, Tuesday',
   'Six guests, nine days, no signal. Everybody was quiet for the last hour before the pass, and it was not because they were tired.',
   'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=75&auto=format&fit=crop', now() - interval '12 hours'),
  ('00000000-0000-4000-8000-000000000222', '00000000-0000-4000-8000-000000000119', (select id from public.products where slug = 'wizfridge-retro'), '4:40 am',
   'Butter on the counter, trays in the oven, radio on low. By six the whole street smells of it, and that is all the advertising I do.',
   'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?w=1200&q=75&auto=format&fit=crop', now() - interval '18 hours'),
  ('00000000-0000-4000-8000-000000000223', '00000000-0000-4000-8000-000000000117', (select id from public.products where slug = 'wizstrum'), 'Day one hundred',
   'I promised myself a hundred days before I showed anyone. Three chords, two and a half songs, and fingers like old leather.',
   'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=1200&q=75&auto=format&fit=crop', now() - interval '27 hours'),
  ('00000000-0000-4000-8000-000000000224', '00000000-0000-4000-8000-000000000121', (select id from public.products where slug = 'wizmat'), 'The bell is the sun',
   'Terrace class starts when it touches the water. Nobody has ever been late.',
   'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=75&auto=format&fit=crop', now() - interval '38 hours'),
  ('00000000-0000-4000-8000-000000000225', '00000000-0000-4000-8000-000000000120', (select id from public.products where slug = 'wizseat-stool'), 'Everything on the bench',
   'My father kept eleven tools. I have about forty and still use his eleven. The stool in the shop is made with six of them.',
   'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=1200&q=75&auto=format&fit=crop', now() - interval '47 hours'),
  ('00000000-0000-4000-8000-000000000226', '00000000-0000-4000-8000-000000000123', (select id from public.products where slug = 'wizwardrobe'), 'New season on the rail',
   'Everything here was made within forty kilometres of the shop. The wardrobe behind it holds the ones I could not part with.',
   'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200&q=75&auto=format&fit=crop', now() - interval '58 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000377', '00000000-0000-4000-8000-000000000219', null, '00000000-0000-4000-8000-000000000119', 'I am coming for the second cup. I will bring croissants.', now() - interval '2.6 hours'),
  ('00000000-0000-4000-8000-000000000379', '00000000-0000-4000-8000-000000000219', null, '00000000-0000-4000-8000-000000000103', 'How is the new seal holding?', now() - interval '2 hours'),
  ('00000000-0000-4000-8000-000000000381', '00000000-0000-4000-8000-000000000220', null, '00000000-0000-4000-8000-000000000109', 'Up is the best direction.', now() - interval '5 hours'),
  ('00000000-0000-4000-8000-000000000383', '00000000-0000-4000-8000-000000000220', null, '00000000-0000-4000-8000-000000000114', 'Is there a version of this ride that is downhill?', now() - interval '4 hours'),
  ('00000000-0000-4000-8000-000000000385', '00000000-0000-4000-8000-000000000221', null, '00000000-0000-4000-8000-000000000115', 'Do you need a second drone on the next one? Asking for me.', now() - interval '11 hours'),
  ('00000000-0000-4000-8000-000000000388', '00000000-0000-4000-8000-000000000221', null, '00000000-0000-4000-8000-000000000107', 'I have an exam in this week. I am looking at this instead.', now() - interval '8 hours'),
  ('00000000-0000-4000-8000-000000000389', '00000000-0000-4000-8000-000000000222', null, '00000000-0000-4000-8000-000000000106', 'I am a writer. I have seen 4:40 am, but never on purpose.', now() - interval '17 hours'),
  ('00000000-0000-4000-8000-000000000390', '00000000-0000-4000-8000-000000000222', null, '00000000-0000-4000-8000-000000000111', 'Do you post to Hyderabad?', now() - interval '16 hours'),
  ('00000000-0000-4000-8000-000000000392', '00000000-0000-4000-8000-000000000223', null, '00000000-0000-4000-8000-000000000110', 'Come to the garage when you are in Chennai. I will record the two and a half.', now() - interval '26 hours'),
  ('00000000-0000-4000-8000-000000000394', '00000000-0000-4000-8000-000000000223', null, '00000000-0000-4000-8000-000000000101', 'This belongs in the journal. May I call you?', now() - interval '24 hours'),
  ('00000000-0000-4000-8000-000000000396', '00000000-0000-4000-8000-000000000224', null, '00000000-0000-4000-8000-000000000109', 'Do you take runners who cannot touch their toes?', now() - interval '36 hours'),
  ('00000000-0000-4000-8000-000000000398', '00000000-0000-4000-8000-000000000225', null, '00000000-0000-4000-8000-000000000112', 'I am restoring a house in Jaipur and I have forty tools and no idea. Which six?', now() - interval '46 hours'),
  ('00000000-0000-4000-8000-000000003101', '00000000-0000-4000-8000-000000000225', null, '00000000-0000-4000-8000-000000000102', 'This stool is why we started selling furniture at all.', now() - interval '42 hours'),
  ('00000000-0000-4000-8000-000000003102', '00000000-0000-4000-8000-000000000226', null, '00000000-0000-4000-8000-000000000113', 'That rust colour, please. Do you ship to Kolkata?', now() - interval '56 hours'),
  ('00000000-0000-4000-8000-000000003104', '00000000-0000-4000-8000-000000000226', null, '00000000-0000-4000-8000-000000000108', 'This is a palette, not a rail.', now() - interval '50 hours')
on conflict do nothing;

insert into public.comments (id, post_id, parent_id, user_id, body, created_at) values
  ('00000000-0000-4000-8000-000000000378', '00000000-0000-4000-8000-000000000219', '00000000-0000-4000-8000-000000000377', '00000000-0000-4000-8000-000000000116', 'Then it is a trade, not a queue.', now() - interval '2.2 hours'),
  ('00000000-0000-4000-8000-000000000380', '00000000-0000-4000-8000-000000000219', '00000000-0000-4000-8000-000000000379', '00000000-0000-4000-8000-000000000116', 'Better than I am. Thank you for posting it so fast.', now() - interval '1.5 hours'),
  ('00000000-0000-4000-8000-000000000382', '00000000-0000-4000-8000-000000000220', '00000000-0000-4000-8000-000000000381', '00000000-0000-4000-8000-000000000118', 'You would say that. You run it.', now() - interval '4.5 hours'),
  ('00000000-0000-4000-8000-000000000384', '00000000-0000-4000-8000-000000000220', '00000000-0000-4000-8000-000000000383', '00000000-0000-4000-8000-000000000118', 'Yes. It is the second half.', now() - interval '3.5 hours'),
  ('00000000-0000-4000-8000-000000000386', '00000000-0000-4000-8000-000000000221', '00000000-0000-4000-8000-000000000385', '00000000-0000-4000-8000-000000000122', 'I need somebody to carry the potatoes.', now() - interval '10 hours'),
  ('00000000-0000-4000-8000-000000000387', '00000000-0000-4000-8000-000000000221', '00000000-0000-4000-8000-000000000385', '00000000-0000-4000-8000-000000000115', 'I can carry potatoes.', now() - interval '9.5 hours'),
  ('00000000-0000-4000-8000-000000000391', '00000000-0000-4000-8000-000000000222', '00000000-0000-4000-8000-000000000390', '00000000-0000-4000-8000-000000000119', 'I would, but they would arrive as a different pastry.', now() - interval '15 hours'),
  ('00000000-0000-4000-8000-000000000393', '00000000-0000-4000-8000-000000000223', '00000000-0000-4000-8000-000000000392', '00000000-0000-4000-8000-000000000117', 'Please give me another hundred days.', now() - interval '25 hours'),
  ('00000000-0000-4000-8000-000000000395', '00000000-0000-4000-8000-000000000223', '00000000-0000-4000-8000-000000000394', '00000000-0000-4000-8000-000000000117', 'You may. My wife will tell you the honest version.', now() - interval '23 hours'),
  ('00000000-0000-4000-8000-000000000397', '00000000-0000-4000-8000-000000000224', '00000000-0000-4000-8000-000000000396', '00000000-0000-4000-8000-000000000121', 'Those are my favourite students. They have the furthest to go.', now() - interval '35 hours'),
  ('00000000-0000-4000-8000-000000000399', '00000000-0000-4000-8000-000000000225', '00000000-0000-4000-8000-000000000398', '00000000-0000-4000-8000-000000000120', 'Saw, plane, chisel, mallet, square, patience.', now() - interval '45 hours'),
  ('00000000-0000-4000-8000-000000003100', '00000000-0000-4000-8000-000000000225', '00000000-0000-4000-8000-000000000398', '00000000-0000-4000-8000-000000000112', 'I am out of stock on the last one.', now() - interval '44 hours'),
  ('00000000-0000-4000-8000-000000003103', '00000000-0000-4000-8000-000000000226', '00000000-0000-4000-8000-000000003102', '00000000-0000-4000-8000-000000000123', 'For you, tomorrow.', now() - interval '55 hours')
on conflict do nothing;

-- Members like about half of what the others post.
insert into public.post_likes (post_id, user_id)
select p.id, m.id
from public.posts p
cross join public.profiles m
where p.id::text like '00000000-0000-4000-8000-%'
  and m.id::text like '00000000-0000-4000-8000-%'
  and m.id <> p.user_id
  and abs(hashtext(p.id::text || m.id::text)) % 100 < 58
on conflict do nothing;

-- Journal -----------------------------------------------------------------------

insert into public.blog_posts (id, slug, title, excerpt, category, tags, image_url, author_name, published_at, content) values
  ('00000000-0000-4000-8000-000000000401', 'ira-goa-by-drone', 'Ira, two drones and a very early morning',
   'Ira Kapoor posted a photo of Goa just after sunrise and our whole office changed its wallpaper. We asked how it was made.',
   'Community', array['drones', 'travel', 'photography'], 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=75&auto=format&fit=crop', 'Maya Iyer', now() - interval '1 days',
   'Ira Kapoor films places for a living and lives in New Delhi, in theory. In practice Ira was on a beach in Goa at five in the morning last week, waiting for the wind to drop.

> The coast is awake long before the light is. You are never the first one there.

## The kit fits in a jacket

Ira carries two drones. The [WizFly Explorer](/product/wizfly-explorer) handles coastlines and weather. The [WizFly Mini](/product/wizfly-mini) handles everything else, because it folds down to the size of a sandwich and weighs under 250 g.

The Goa photo was the Mini. Ira stood well back, stayed clear of people and let the zoom do the work.

## Three habits worth stealing

- **Scout on foot the evening before.** You learn where the palms and wires are while you can still see them.
- **Fly the first battery without filming.** Nerves show up in footage.
- **Pack one charger.** The [WizCharge 65W](/product/wizcharge-65) covers the drone, the phone and the laptop.

## Before you fly

Check the airspace map on Digital Sky every time, even for a beach you know. Stay in the green, keep well clear of airports, forts and crowds, and ask the local police station when you are unsure.

Ira''s next stop is Shillong, where Nina Lyngdoh has promised rain.'),
  ('00000000-0000-4000-8000-000000000402', 'which-wizphone', 'Which WizPhone is yours?',
   'Five phones, one honest question: what do you do with it most? Our head of product talks some people out of spending more.',
   'Buying guides', array['phones'], 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=1200&q=75&auto=format&fit=crop', 'Rohan Mehta', now() - interval '6 days',
   'People ask me which phone is best. The better question is what you do with one on an ordinary Tuesday.

## You take photos

Choose the [WizPhone Vision](/product/wizphone-vision). It has three lenses, and it is what Priya Shah held over a puddle for the Gateway picture everyone in the community is talking about.

If you want most of that camera with a longer battery, the [WizPhone Pro X](/product/wizphone-pro-x) is the all-rounder.

## You watch and play

The [WizPhone Edge](/product/wizphone-edge) has the biggest screen and the loudest speakers. Karan Verma calls it superb for games and recommends a case. I agree about the case.

## You carry too much already

The [WizPhone Air](/product/wizphone-air) weighs 158 g. Ira Kapoor travels with it and keeps forgetting which pocket it is in.

## You want a phone, and that is all

Buy the [WizPhone Lite](/product/wizphone-lite) and stop reading. Aisha Rahman asked me last week if it was worth paying more to photograph lecture slides. It is not.

> The best phone is the cheapest one that does the thing you do every day.

Still unsure? Ask in the community. Somebody there owns the one you are looking at.'),
  ('00000000-0000-4000-8000-000000000403', 'first-10k', 'Your first 10k, according to Nina',
   'Running coach Nina Lyngdoh has taken forty beginners to their first 10k. The plan is slower than you think.',
   'Community', array['running', 'wearables'], 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1200&q=75&auto=format&fit=crop', 'Maya Iyer', now() - interval '12 days',
   'Nina Lyngdoh coaches beginners in Shillong, where the hills start at the front door and so does the rain. Forty of them have now finished a 10k. Nina''s advice starts with doing less.

## Eight weeks, three runs a week

- **Run one is easy.** You should be able to complain about it out loud while running.
- **Run two is stairs or hills.** Six rounds, walk down, and stop while you still like it.
- **Run three is long.** Add ten minutes each week, never more.

In summer, start before six. No finishing time is worth running through a May afternoon.

## What to watch on your watch

Beginners look at pace. Nina turns it off and leaves heart rate and time.

> Pace is a mood. Heart rate is information.

The [WizWatch Sport](/product/wizwatch-sport) has this plan built in, and it is the one Nina hands to beginners. The [WizWatch Elite](/product/wizwatch-elite) adds sleep tracking and a brighter display. The [WizBand](/product/wizband) does the basics for less than most running shoes.

## Two things people forget

Earbuds that stay in. Nina wears [WizBuds Pro](/product/wizbuds-pro), one ear at a time near traffic.

And a rest day. Put it in the calendar like any other run.'),
  ('00000000-0000-4000-8000-000000000404', 'battery-care', 'Make a battery last twice as long',
   'Most of the phones that reach our repair bench have one tired part. Here is how to keep yours off the bench.',
   'Care', array['repairs', 'batteries'], 'https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=1200&q=75&auto=format&fit=crop', 'Sana Qureshi', now() - interval '19 days',
   'I look after repairs. Seven out of ten phones on my bench need a new battery and nothing else, and most of those batteries aged early.

## Heat is the enemy

A phone on a dashboard in May ages more in an afternoon than in a normal month. Charge on a hard surface, not under a pillow, and take thick cases off if the phone gets warm.

## Stay in the middle

Batteries like to sit between 20% and 80%. You do not have to police it. Turn on the 80% limit in the battery settings and forget about it.

- Overnight charging is fine with the limit on.
- A full charge before a long train journey is fine too. That is what it is for.
- Do not store a device flat. Leave it half full.

## One good charger beats four bad ones

Cheap chargers run hot. The [WizCharge 65W](/product/wizcharge-65) adjusts to whatever you plug in, so it will not push a pair of earbuds the way it pushes a laptop. If your power cuts out often, a surge protector is worth more than a second charger.

## When it is time

If your phone drops under 80% of its original capacity, we will fit a new battery in a day. And if the whole thing is beyond help, send it anyway. We strip it for parts, and those parts fix somebody else''s phone.'),
  ('00000000-0000-4000-8000-000000000405', 'a-quieter-desk', 'A quieter desk in five small changes',
   'Ananya Bose tidies desks to relax. We asked for five changes anyone can make in an afternoon.',
   'Guides', array['desk', 'work'], 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1200&q=75&auto=format&fit=crop', 'Maya Iyer', now() - interval '27 days',
   'Ananya Bose designs interfaces in Kolkata and has one rule at home: nothing new arrives until something leaves. We asked for the short version.

## 1. Lose the cables

One cable is a line. Five are a nest. The [WizView 27](/product/wizview-27) takes picture and power over a single USB-C lead.

## 2. Pick one keyboard

Dev Kulkarni owns five and disagrees. Ananya suggests the [WizKeys Wireless Keyboard](/product/wizkeys-wireless), which pairs with three devices, or the [WizKeys Colour](/product/wizkeys-colour) if your desk needs cheering up.

## 3. Light the wall, not the screen

A lamp behind the monitor is easier on the eyes than one above it. The [WizHome Desk Lamp](/product/wizhome-lamp) warms up by itself as the evening goes on.

## 4. Give your phone another room

This is Dev''s contribution, and it is free. Four hours, no notifications, a week of work done before lunch.

## 5. Leave something empty

> The empty part of a desk is the part you think with.

Take a photo before and after, and post it in the community. Ananya will count your mugs.'),
  ('00000000-0000-4000-8000-000000000406', 'how-we-choose', 'How a product earns its place on our shelf',
   'We say no to about nine in ten. Here is the test every product goes through before you see it.',
   'Behind the store', array['products'], 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=75&auto=format&fit=crop', 'Rohan Mehta', now() - interval '34 days',
   'We could sell a thousand things. We sell a little over a hundred. Here is how something gets to be one of them.

## Somebody has to live with it

Every product spends a month in a real home, usually mine. The [WizHome Vacuum](/product/wizhome-vacuum) stayed for two, because my cat needed longer to reach a decision.

It also has to live with India: dust, a wet July, and power that comes and goes.

## It has to be repairable

Sana Qureshi takes one apart before we order any. If the battery is glued in, the conversation is over.

> If I cannot open it, you do not really own it.

## It has to beat what we have

New things replace old things. When the [WizSound Air](/product/wizsound-air) arrived, two other pairs of headphones left.

## Customers get a vote

Arjun Nair told us our first microphone picked up every horn outside the studio garage. The [WizMic Studio](/product/wizmic-studio) is the one that did not.

I am planning the summer range now. Tell me what is missing in the community. Vikram Singh has already won me over on silent fan regulators.')
on conflict do nothing;

insert into public.blog_posts (id, slug, title, excerpt, category, tags, image_url, author_name, published_at, content) values
  ('00000000-0000-4000-8000-000000000407', 'why-we-sell-kettles', 'Why a gadget shop now sells kettles',
   'Bicycles, guitars, a very heavy pot. Our shelf has six new departments, and it started with a stool.',
   'Behind the store', array['products', 'kitchen'], 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&q=75&auto=format&fit=crop', 'Rohan Mehta', now() - interval '5 hours',
   'Last winter a parcel arrived at the shop with no letter in it. Inside was a wooden stool. Imran Wani had made it in Srinagar and wanted to know if it was good enough.

Sana Qureshi tried to take it apart and could not find a screw. We had been selling phones for seven years and nothing had ever beaten her before.

## The same three questions

We ask the same things about a kettle that we ask about a laptop. Do people want it? Will it last? Can it be mended?

The [WizKettle](/product/wizkettle) has no plug and nothing to break. The [WizRide Colour](/product/wizride-colour) has one gear. The [WizBrew Espresso](/product/wizbrew-espresso) has forty parts, and we stock all forty.

## People who know better than us

I know phones. I do not know bread. So we asked.

- **Rhea Fernandes** bakes in Mangaluru and chose the [WizPot](/product/wizpot) out of nine.
- **Harpreet Gill** repairs cycles in Chandigarh and sent two of our first three bicycles back.
- **Siddharth Rao** is learning the guitar at sixty-three and picked the strings.

> If somebody uses a thing every day for a living, listen to them and write it down.

## What we will not do

We will not sell everything. Six new departments, thirty-two new things, and more than two hundred that we said no to.

The first stool is behind the counter in Bengaluru. Sana sits on it.'),
  ('00000000-0000-4000-8000-000000000408', 'nine-tables', 'Nine tables and one good machine',
   'Meera Patel opened a café in Ahmedabad with a loan, a lease and no idea how to make coffee. That was three years ago.',
   'Community', array['coffee', 'small business'], 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=75&auto=format&fit=crop', 'Maya Iyer', now() - interval '2 days',
   'Meera Patel used to do the accounts for a cloth merchant. Then the tea stall under the office closed, and Meera took the lease before asking what it would cost.

> I knew numbers. I did not know milk.

## Buy one thing well

The café opened with second-hand furniture and one new machine. Today that is a [WizBrew Espresso](/product/wizbrew-espresso), and it makes about eighty cups a day.

"Everything else can be old," Meera says. "Nobody forgives bad coffee."

## Make it easy to clean

The first chairs were beautiful and took ten minutes each. The [WizSeat Shell](/product/wizseat-shell) takes ten seconds. There are thirty-six of them, and nobody has stayed late to scrub since.

## Let people take a piece home

Customers kept asking about the cups. They are [WizCups](/product/wizcups), thrown by hand, and no two are the same. Regulars have started to ask for theirs by name.

## Three numbers Meera watches

- **Cups before nine.** If that drops, something is wrong at the door.
- **Minutes at the till.** More than two, and the queue walks away.
- **Names learned.** One a day. It is up to four hundred.

The chai, for the record, is still better than the wifi.'),
  ('00000000-0000-4000-8000-000000000409', 'your-first-bicycle', 'Which bicycle should you buy first?',
   'Harpreet Gill has repaired bicycles in Chandigarh for twenty years. The advice is short, and it is mostly about where you are going.',
   'Buying guides', array['bicycles'], 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=1200&q=75&auto=format&fit=crop', 'Rohan Mehta', now() - interval '8 days',
   'Harpreet Gill asks every new customer one question. Not how fast, and not how much. Where?

## To the shop and back

Buy the [WizRide Colour](/product/wizride-colour). One gear means one less thing to mend. Harpreet rents out six of them and complains that they never break.

## To work, in work clothes

Buy the [WizRide City](/product/wizride-city). You sit upright, the mudguards save your trousers, and eight gears are enough for any flyover.

## To places without a road

Buy the [WizRide Trail](/product/wizride-trail). It is heavier and slower, and you will be glad of both when the tarmac ends.

## As fast as possible

Then you do not need this guide, and you know about the [WizRide Carbon](/product/wizride-carbon) already.

## Three things that matter more than the bicycle

- **The height of the saddle.** Your leg should be almost straight at the bottom.
- **Air.** Press the tyre with a thumb every Sunday. Most bad bicycles are just flat.
- **A bell.** This is India.

> The best bicycle is the one by the door, not the one in the shed.

The Sunday ride leaves at six. Harpreet says to eat first.'),
  ('00000000-0000-4000-8000-000000000410', 'guitar-at-sixty-three', 'A hundred days of three chords',
   'Siddharth Rao ran a bank branch for thirty-one years. On the first morning of retirement, a yellow guitar arrived.',
   'Community', array['music', 'learning'], 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=1200&q=75&auto=format&fit=crop', 'Maya Iyer', now() - interval '4 days',
   'Siddharth Rao kept a promise for a hundred days and told nobody except the family, who could hear it.

"I managed a bank for thirty-one years," Siddharth says. "I had forgotten what it is like to be bad at something."

## Ten minutes, not an hour

The rule was ten minutes a day, straight after breakfast. Some days it became an hour. No day was missed.

## Make it easy to start

The [WizStrum](/product/wizstrum) lives on a stand beside the sofa, never in its bag.

> A guitar in a case is furniture. A guitar on a stand is a question.

## Sore fingers are a receipt

They hurt for three weeks and then they did not. Lower strings help, and so does cutting your nails.

## Play with somebody

Siddharth''s wife plays the [WizPiano 88](/product/wizpiano-88), and has done for forty years. They now share one song. It is slow, and it is theirs.

Arjun Nair has offered to record it in Chennai. Siddharth has asked for another hundred days.'),
  ('00000000-0000-4000-8000-000000000411', 'ten-days-one-bag', 'Ten days in one bag',
   'Trekking guide Tenzin Dolma packs for the high passes of Ladakh. Most of the list is about what to leave at home.',
   'Guides', array['travel', 'packing'], 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=75&auto=format&fit=crop', 'Sana Qureshi', now() - interval '15 days',
   'Tenzin Dolma has walked guests over the same passes for eleven years, and can guess the weight of a bag by looking at its owner.

## Start with the bag

Choose a small one. A big bag asks to be filled. Tenzin carries the 22-litre [WizPack Canvas](/product/wizpack-canvas), because rain runs off it and every strap can be replaced.

## Then take half out

- **Two shirts.** One on you, one drying.
- **One warm layer** you would be happy to sleep in.
- **Good socks.** Three pairs. This is the place to spend money.
- **A flask.** The [WizFlask](/product/wizflask) keeps tea hot past noon, and hot tea fixes most problems above 4,000 metres.

## Share the heavy things

One [WizTent](/product/wiztent) sleeps two and weighs 2.1 kg. Split it, and each of you carries a bag of sugar.

## Charge before you go

Cold empties a battery fast. Sleep with your phone inside your jacket and switch it off until you need it.

> Nobody has ever thanked me for bringing more.

## Leave this at home

Jeans, a hairdryer and a plan for every hour. Tenzin has seen all three on the same person.')
on conflict do nothing;

-- The shop has grown since that story was first added.
update public.blog_posts
set content = replace(replace(content, 'We sell fifty-five.', 'We sell a little over a hundred.'), 'We sell eighty-five.', 'We sell a little over a hundred.')
where slug = 'how-we-choose';

-- Careers -----------------------------------------------------------------------

insert into public.jobs (id, title, department, location, type, description, requirements, created_at) values
  ('00000000-0000-4000-8000-000000000501', 'Frontend Developer', 'Engineering', 'Bengaluru, or remote in India', 'Full-time',
   'Build the storefront that people actually shop in. You will own features end to end, on phones first, and work beside Rohan and the product team every day.',
   array['Three or more years with React', 'You care about speed and accessibility, and can show it', 'Comfortable with SQL', 'You write clearly'], now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000502', 'Customer Care Specialist', 'Customer care', 'Bengaluru, Karnataka', 'Full-time',
   'Help people choose well and fix things when they break. You spend one day a week at the repair bench with Sana, so you always know what you are talking about.',
   array['Patience on a Monday', 'Good English and Hindi, and Kannada if you have it', 'Curiosity about how things work'], now() - interval '14 days'),
  ('00000000-0000-4000-8000-000000000503', 'Product Photographer', 'Content', 'Bengaluru, Karnataka', 'Contract',
   'Shoot the products and the people who use them. Six months, two shoot days a week, working with Maya on the journal and the shop.',
   array['A portfolio with objects and people in it', 'Your own camera', 'You can light a black phone on a black desk'], now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000504', 'Warehouse Assistant', 'Operations', 'Bengaluru, Karnataka', 'Part-time',
   'Pick, pack and post, four mornings a week. We keep the parcels small, the cardboard recycled and the radio on.',
   array['Mornings suit you', 'You can lift 15 kg', 'A good eye for detail'], now() - interval '21 days')
on conflict do nothing;

insert into public.job_applications (id, job_id, name, email, phone, cover_letter, created_at) values
  ('00000000-0000-4000-8000-000000000601', '00000000-0000-4000-8000-000000000503', 'Priya Shah', 'priya@wiztech.example', '+91 00000 00142',
   'You may know my Gateway picture in your community. I shoot weddings at weekends and would love to spend two weekdays on objects that hold still. I can move to Bengaluru for six months after the wedding season.', now() - interval '2 days'),
  ('00000000-0000-4000-8000-000000000602', '00000000-0000-4000-8000-000000000501', 'Rahul Deshpande', 'rahul.deshpande@mail.example', '+91 00000 00176',
   'I rebuilt a bus ticket site so it loads in under a second on an old phone. I would like to do the same for you, and I read your journal post on repairable products twice.', now() - interval '5 days'),
  ('00000000-0000-4000-8000-000000000603', '00000000-0000-4000-8000-000000000502', 'Neha Joshi', 'neha.joshi@mail.example', '+91 00000 00118',
   'Four years on a hotel front desk in Mysuru, and I fix radios for fun. A day a week at the repair bench is the reason I am writing.', now() - interval '7 days'),
  ('00000000-0000-4000-8000-000000000604', '00000000-0000-4000-8000-000000000501', 'Farhan Ali', 'farhan.ali@mail.example', '+91 00000 00163',
   'I lead the web team at a small bank and miss building things people enjoy. My side project is an accessible seat map used by two theatres.', now() - interval '8 days')
on conflict do nothing;

-- Visits ------------------------------------------------------------------------

-- Sample traffic for the admin overview. To clear it before going live:
-- delete from public.analytics_events where params ->> 'sample' = 'true';

insert into public.analytics_events (name, params, path, user_id, created_at)
select 'page_view', '{"sample": true}', '/product/' || p.slug,
  case when u.role = 'user' and r.name = 'user' then u.id end,
  now() - interval '30 days' * power((abs(hashtext(p.slug || u.id::text || r.name)) % 100000) / 100000.0, 1.3)
from public.products p
cross join public.profiles u
cross join public.roles r
where u.id::text like '00000000-0000-4000-8000-%'
  and abs(hashtext(r.name || p.slug || u.id::text)) % 100 < 12 + abs(hashtext(p.slug)) % 45 + case when p.is_featured then 25 else 0 end
  and not exists (select 1 from public.analytics_events where params ->> 'sample' = 'true' and path = '/product/' || p.slug);

insert into public.analytics_events (name, params, path, user_id, created_at)
select 'page_view', '{"sample": true}', case (abs(hashtext(c.id::text || u.id::text)) % 10)
    when 0 then '/blog' when 1 then '/blog' when 2 then '/social' when 3 then '/social' when 4 then '/careers'
    when 5 then '/shop' when 6 then '/shop' when 7 then '/shop' else '/' end,
  case when u.role = 'user' then u.id end,
  now() - interval '30 days' * power((abs(hashtext(u.id::text || c.id::text)) % 100000) / 100000.0, 1.3)
from public.comments c
cross join public.profiles u
where u.id::text like '00000000-0000-4000-8000-%'
  and c.id::text like '00000000-0000-4000-8000-%'
  and not exists (select 1 from public.analytics_events where params ->> 'sample' = 'true' and path not like '/product/%');
