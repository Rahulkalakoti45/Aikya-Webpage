// All business details and page content live here.
// Edit this file to change text, phone numbers, services or reviews.

export const business = {
  name: 'Sri Aikya Digital Printing Hub',
  shortName: 'Aikya Digital',
  tagline: 'One stop solution for all printing services',
  phone: '+91 99513 99995',
  phoneHref: 'tel:+919951399995',
  whatsapp: 'https://wa.me/919951399995',
  email: 'info@sriaikyadigitalprintinghub.com',
  address: 'Beside Union Bank, Near Old Boring Office, Naimnagar, Hanamkonda, Telangana',
  hours: 'Mon – Sun, 9:00 AM – 9:00 PM',
  areas: ['Hanamkonda', 'Warangal', 'Kazipet'],
  mapsLink: 'https://maps.app.goo.gl/xwJW3AXEyJ97yUqm9',
  mapEmbed:
    'https://maps.google.com/maps?hl=en&q=Aikya%20Digital%20Flex%20Printing%20Hanamkonda&z=15&output=embed',
  rating: '4.9',
}

export const categories = [
  { id: 'printing', label: 'Printing' },
  { id: 'signage', label: 'Signage' },
  { id: 'cutting', label: 'Cutting & Gifts' },
]

// `slug` is also the page address, e.g. /flex — the same addresses as the old site.
export const services = [
  {
    slug: 'flex',
    seoTitle: 'Flex Printing & Vinyl Banners in Hanamkonda, Warangal',
    details:
      'Need a flex banner or hoarding in Hanamkonda or Warangal? We print star flex and premium vinyl on large-format eco-solvent machines, so colours stay bright outdoors through sun and rain. Shop banners, election and event flex, hoardings, standees and backdrops are printed to your exact size.',
    category: 'printing',
    title: 'Flex & Vinyl Printing',
    short: 'Hoardings, shop banners and event backdrops.',
    description:
      'High-resolution outdoor and indoor branding solutions. We use star flex and premium vinyl materials that are weather-resistant, vibrant, and durable. Perfect for hoardings, shop banners, and event backdrops.',
    image: '/images/flex.jpg',
    uses: ['Hoardings', 'Shop banners', 'Event backdrops', 'Indoor branding'],
  },
  {
    slug: 'uv',
    seoTitle: 'UV Printing on Glass, Acrylic & Wood in Hanamkonda',
    details:
      'Our UV flatbed printer prints directly onto glass, acrylic, wood, metal and more, with ink that dries instantly under UV light. It is ideal for name plates, acrylic signs, glass décor, corporate gifts and textured finishes, made locally in Hanamkonda.',
    category: 'printing',
    title: 'UV & LED Printing',
    short: 'Print straight onto glass, wood, acrylic and metal.',
    description:
      'Experience the future of printing with our UV flatbed technology. We can print directly onto glass, wood, acrylic, and metal with instant drying and textured finishes that stand out.',
    image: '/images/uv.jpg',
    uses: ['Glass', 'Wood', 'Acrylic', 'Metal'],
  },
  {
    slug: 'canvas',
    seoTitle: 'Canvas Photo Printing in Hanamkonda, Warangal',
    details:
      'Get your photos printed on canvas in Hanamkonda. We use archival-grade canvas and inks so family portraits, wedding photos and artwork look rich and last for years without fading. A thoughtful gift and a lovely way to decorate your walls.',
    category: 'printing',
    title: 'Canvas Printing',
    short: 'Photos and art on archival-grade canvas.',
    description:
      'Turn your photos and digital art into museum-quality masterpieces. We use archival-grade canvas and inks to ensure your memories last a lifetime without fading.',
    image: '/images/canvas.jpg',
    uses: ['Family photos', 'Digital art', 'Wall décor', 'Gifts'],
  },
  {
    slug: 'tshirt',
    seoTitle: 'Custom T-Shirt Printing in Hanamkonda, Warangal',
    details:
      'Custom T-shirt printing in Hanamkonda for companies, schools, colleges, teams and events. Choose sublimation, screen printing or heat transfer depending on your design and quantity — from a single personalised tee to bulk uniforms.',
    category: 'printing',
    title: 'T-Shirt Printing',
    short: 'Uniforms, event tees and merchandise.',
    description:
      'Wear your brand. We offer sublimation, screen printing, and heat transfer services for corporate uniforms, event t-shirts, and personalized merchandise.',
    image: '/images/tshirt.jpg',
    uses: ['Sublimation', 'Screen printing', 'Heat transfer', 'Uniforms'],
  },
  {
    slug: 'dtf',
    seoTitle: 'DTF Printing (Direct to Film) in Hanamkonda',
    details:
      'DTF (direct to film) printing gives vibrant, full-colour designs on any fabric colour, including dark T-shirts and hoodies. Prints are soft, stretchable and durable — great for detailed artwork, small batches and custom apparel in Hanamkonda and Warangal.',
    category: 'printing',
    title: 'DTF Printing',
    short: 'Full-colour prints on any fabric colour.',
    description:
      'Direct-to-Film technology allows for vibrant, full-color prints on any fabric color. Durable, stretchable, and soft to the touch, perfect for detailed apparel designs.',
    image: '/images/dtf.jpg',
    uses: ['Any fabric colour', 'Detailed designs', 'Stretchable', 'Soft finish'],
  },
  {
    slug: 'led',
    seoTitle: 'LED Sign Boards in Hanamkonda, Warangal',
    details:
      'Make your shop visible day and night with a custom LED sign board from Hanamkonda. We fabricate energy-efficient, ultra-bright LED boards for shop fronts, clinics, offices and showrooms, built to withstand weather outdoors.',
    category: 'signage',
    title: 'LED Sign Boards',
    short: 'Bright, energy-efficient boards seen day and night.',
    description:
      'Illuminate your brand with our custom-fabricated LED boards. Energy-efficient, ultra-bright, and built to withstand the elements, ensuring your business is visible day and night.',
    image: '/images/leds.jpg',
    uses: ['Shop fronts', 'Offices', 'Showrooms', 'Outdoor'],
  },
  {
    slug: 'channel',
    seoTitle: 'Channel Letter Bending & 3D Signage in Hanamkonda',
    details:
      'Our automated channel bending machine shapes 3D letters in aluminium and steel for premium shop and office signage. Channel letters can be lit or unlit and give your brand name a sharp, professional look on any building front in Hanamkonda or Warangal.',
    category: 'signage',
    title: 'Channel Bending',
    short: '3D letters in aluminium and steel.',
    description:
      'Give your signage depth and dimension. Our automated channel bending machines create perfectly shaped 3D letters in aluminum and steel for a sophisticated, professional look.',
    image: '/images/channell.jpg',
    uses: ['3D letters', 'Aluminium', 'Steel', 'Lit or unlit'],
  },
  {
    slug: 'backlit',
    seoTitle: 'Backlit & Glow Sign Boards in Hanamkonda',
    details:
      'Glow sign boards and backlit boards light your shop name evenly with no dark patches. We use quality acrylic and uniform LED modules for shop fronts, kiosks and menu boards across Hanamkonda and Warangal.',
    category: 'signage',
    title: 'Backlit & Glow Boards',
    short: 'Smooth, shadow-free glow sign boards.',
    description:
      'Catch the eye with evenly lit glow sign boards. We use high-quality acrylics and uniform LED modules to create smooth, shadow-free illumination for shop fronts and kiosks.',
    image: '/images/backlit.jpg',
    uses: ['Shop fronts', 'Kiosks', 'Acrylic boards', 'Even lighting'],
  },
  {
    slug: 'retro',
    seoTitle: 'Retro & Neon Signage in Hanamkonda, Warangal',
    details:
      'Give your café, restaurant or store character with neon-style and vintage signage. Retro signs make great photo spots and help themed spaces in Hanamkonda and Warangal stand out.',
    category: 'signage',
    title: 'Retro Signage',
    short: 'Neon-style and vintage signs with character.',
    description:
      'Add character to your space with neon-style and vintage signage. Perfect for cafes, restaurants, and thematic spaces looking for that classic, nostalgic aesthetic.',
    image: '/images/retro.jpg',
    uses: ['Cafés', 'Restaurants', 'Themed spaces', 'Neon style'],
  },
  {
    slug: 'radium',
    seoTitle: 'Radium Stickers & Radium Works in Hanamkonda',
    details:
      'Precision-cut radium (reflective) stickers for vehicles, number plates, road signs and name boards that shine at night when light hits them. Radium works improve safety and visibility — done quickly at our Hanamkonda shop.',
    category: 'signage',
    title: 'Radium Works',
    short: 'Reflective stickers for vehicles and signs.',
    description:
      'Essential for safety and night visibility. We offer precision-cut radium stickers for vehicles, road signs, and nameplates that reflect light effectively in the dark.',
    image: '/images/radium.jpg',
    uses: ['Vehicles', 'Road signs', 'Name plates', 'Night visibility'],
  },
  {
    slug: 'laser',
    seoTitle: 'Laser Cutting on Acrylic, Wood & MDF in Hanamkonda',
    details:
      'Laser cutting in Hanamkonda for acrylic, wood and MDF with fine, clean edges. We make jali designs, name plates, trophies, mementos, architectural models and custom shapes from your design file.',
    category: 'cutting',
    title: 'Laser Cutting',
    short: 'Precise cuts in acrylic, wood and MDF.',
    description:
      'Intricate designs cut with microscopic precision. Our laser machines handle acrylic, wood, and MDF to create detailed jali works, custom trophies, and architectural models.',
    image: '/images/laser.jpg',
    uses: ['Jali work', 'Trophies', 'Models', 'Acrylic & MDF'],
  },
  {
    slug: 'cnc',
    seoTitle: 'CNC Router Cutting & Engraving in Hanamkonda',
    details:
      'CNC router cutting and engraving for wood, ACP and stone. We create 3D elevation letters, heavy-duty signage, ACP cladding cut-outs and custom furniture parts for businesses and builders in Hanamkonda and Warangal.',
    category: 'cutting',
    title: 'CNC Router',
    short: 'Carving in wood, ACP and stone.',
    description:
      'For robust cutting and engraving needs. We carve wood, ACP, and stone with our CNC routers to create 3D elevations, heavy signage, and custom furniture components.',
    image: '/images/cnc.jpg',
    uses: ['3D elevations', 'Heavy signage', 'Furniture parts', 'ACP & stone'],
  },
  {
    slug: 'printcut',
    seoTitle: 'Sticker Printing & Print-and-Cut Labels in Hanamkonda',
    details:
      'Custom sticker printing with contour cutting in Hanamkonda: product labels, logo stickers, decals and packaging stickers in any shape. Each sticker is printed and cut to shape, ready to peel and stick.',
    category: 'cutting',
    title: 'Print & Cut',
    short: 'Custom-shaped stickers, labels and decals.',
    description:
      'The perfect combination of printing and contour cutting. Ideal for custom stickers, labels, and decals of any shape, delivered ready-to-peel and stick.',
    image: '/images/print.jpg',
    uses: ['Stickers', 'Labels', 'Decals', 'Any shape'],
  },
  {
    slug: 'frames',
    seoTitle: 'Photo Frames & Personalised Gifts in Hanamkonda',
    details:
      'Personalised photo frames, printed mugs, keychains and corporate trophies made in Hanamkonda. A perfect gift for birthdays, weddings, anniversaries and office events.',
    category: 'cutting',
    title: 'Photo Frames & Gifts',
    short: 'Frames, mugs, keychains and trophies.',
    description:
      'Personalize your gifting experience. From elegant photo frames to custom-printed mugs, keychains, and corporate trophies, we have the perfect gift for every occasion.',
    image: '/images/frames.jpg',
    uses: ['Photo frames', 'Mugs', 'Keychains', 'Trophies'],
  },
  {
    slug: 'gift',
    seoTitle: 'Personalised Gift Printing in Hanamkonda, Warangal',
    details:
      'Add names, photos, quotes or logos to cups and accessories for a gift that is truly personal. We print custom gift articles for birthdays, festivals, return gifts and corporate gifting in Hanamkonda and Warangal.',
    category: 'cutting',
    title: 'Gift Articles',
    short: 'Cups and accessories with your names and designs.',
    description:
      'Create a one-of-a-kind gift by adding custom names, quotes, or designs to our high-quality cups and accessories for a truly personal celebration.',
    image: '/images/gift.jpg',
    uses: ['Custom names', 'Quotes', 'Cups', 'Accessories'],
  },
  {
    slug: 'lamination',
    seoTitle: 'Lamination & Eyelet Punching in Hanamkonda',
    details:
      'Hot and cold lamination protects your prints from water, dust and scratches. We also punch heavy-duty eyelets in flex banners so they are easy to hang and install — finishing work done quickly at our Hanamkonda shop.',
    category: 'cutting',
    title: 'Lamination & Eyelet',
    short: 'Hot and cold lamination, eyelet punching.',
    description:
      'Protect and finish your prints. We offer hot and cold lamination for durability, along with heavy-duty eyelet punching for easy banner hanging and installation.',
    image: '/images/lamination.jpg',
    uses: ['Hot lamination', 'Cold lamination', 'Eyelets', 'Banner finishing'],
  },
]

export const featuredSlugs = ['flex', 'led', 'uv', 'channel', 'laser', 'tshirt']

export const reviews = [
  {
    name: 'Sathish Basani',
    color: '#e5127d',
    text: 'Good quality at affordable prices. Trustable people. For me Aikya did good job.',
    link: 'https://maps.app.goo.gl/7gaz8Y73uotkwKSb8',
  },
  {
    name: 'Sandeep Beeravelli',
    color: '#1b9ad6',
    text: 'I am very satisfied with the work. The way they recieving the customers is good and best prices. Quality is good. Thank you Vikram bai..',
    link: 'https://maps.app.goo.gl/LukgFiv1fTeiJ16V6',
  },
  {
    name: 'Ajay Karnati',
    color: '#f2a20f',
    text: 'I had a great experience with this aikya digital printing team. The print quality was sharp and vibrant, exactly how I wanted it.',
    link: 'https://maps.app.goo.gl/Tso5AkYRe3da4v6N9',
  },
]

export const highlights = [
  { title: '24-hour urgent prints', text: 'Rush jobs delivered within a day without cutting corners on quality.' },
  { title: 'Latest machines', text: 'Eco-solvent, star flex, UV flatbed, laser and CNC — all under one roof.' },
  { title: 'Local team', text: 'Printing specialists in Hanamkonda who care about your brand.' },
  { title: 'Fair prices', text: 'Good quality at affordable prices, as our customers say.' },
]

export const faqs = [
  {
    q: 'Where is Sri Aikya Digital Printing Hub located?',
    a: 'We are beside Union Bank, near the Old Boring Office, Naimnagar, Hanamkonda, Telangana. Customers come to us from across Hanamkonda, Warangal and Kazipet.',
  },
  {
    q: 'What are your working hours?',
    a: 'We are open every day, Monday to Sunday, from 9:00 AM to 9:00 PM.',
  },
  {
    q: 'Can you do urgent printing?',
    a: 'Yes. Urgent flex banners and prints can be delivered within 24 hours. Call or WhatsApp us on +91 99513 99995 to check timing for your job.',
  },
  {
    q: 'What printing services do you offer?',
    a: 'Flex and vinyl printing, UV printing, canvas prints, T-shirt and DTF printing, LED sign boards, channel letters, backlit glow boards, retro signage, radium works, laser cutting, CNC routing, print & cut stickers, photo frames, gift articles, lamination and eyelets.',
  },
  {
    q: 'How do I get a price quote?',
    a: 'Send us your size, quantity and design on WhatsApp, fill in the contact form on this website, or visit our shop in Naimnagar. We will reply with a quote.',
  },
]
