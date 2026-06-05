import { Product, Category, Review } from '@/types'

export const DEMO_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Cooling Gadgets', slug: 'cooling-gadgets', description: 'Stay cool anywhere, anytime', image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', is_active: true, created_at: new Date().toISOString() },
  { id: 'cat-2', name: 'Lifestyle Essentials', slug: 'lifestyle-essentials', description: 'Smart products for better living', image_url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&h=300&fit=crop', is_active: true, created_at: new Date().toISOString() },
  { id: 'cat-3', name: 'Desk Setup', slug: 'desk-setup', description: 'Elevate your workspace', image_url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop', is_active: true, created_at: new Date().toISOString() },
  { id: 'cat-4', name: 'Rechargeable Gadgets', slug: 'rechargeable-gadgets', description: 'Wireless freedom', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', is_active: true, created_at: new Date().toISOString() },
]

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Arctic Air Cooler Pro',
    slug: 'arctic-air-cooler-pro',
    price: 2299,
    old_price: 5999,
    short_description: 'Portable mini air cooler with 3-speed settings and LED night light. Perfect for bedroom, office & travel.',
    long_description: `The Arctic Air Cooler Pro is your personal comfort companion. Using advanced evaporative cooling technology, it transforms hot dry air into a refreshing cool breeze in seconds. Unlike traditional fans, it actually cools the air while adding just the right amount of moisture.

**Why Choose Arctic Air Cooler Pro?**
- Whisper-quiet operation at just 40dB
- 3 fan speeds for personalized comfort
- Built-in LED night light with 7 color modes
- USB-C rechargeable - perfect for travel
- Covers up to 45 sq ft effectively

Fill the tank, plug it in, and enjoy instant cooling relief anywhere you go.`,
    category_id: 'cat-1',
    category: { id: 'cat-1', name: 'Cooling Gadgets', slug: 'cooling-gadgets', is_active: true, created_at: '' },
    images: [
      { id: 'img-1', product_id: 'prod-1', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop', alt: 'Arctic Air Cooler', is_thumbnail: true, sort_order: 0 },
      { id: 'img-2', product_id: 'prod-1', url: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=600&h=600&fit=crop', alt: 'Arctic Air Cooler Side', is_thumbnail: false, sort_order: 1 },
    ],
    is_featured: true, is_trending: true, is_new_arrival: false, is_best_seller: true, is_active: true, in_stock: true,
    rating: 4.8, review_count: 247, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-2',
    name: 'Rechargeable Portable Fan',
    slug: 'rechargeable-portable-fan',
    price: 2399,
    old_price: 3999,
    short_description: 'Ultra-quiet 4000mAh rechargeable desk fan with 3 speed modes and 360° rotation. Runs 8-12 hours on single charge.',
    long_description: `Stay comfortable all day with the Rechargeable Portable Fan. Powered by a massive 4000mAh battery, this fan keeps running for up to 12 hours on the lowest setting. Perfect for your desk, bedside table, or outdoor adventures.

**Features:**
- 3 wind speed settings
- 360° vertical tilt adjustment
- USB-C fast charging
- Built-in LED night mode
- Ultra-quiet at 25dB
- Compact, lightweight design`,
    category_id: 'cat-4',
    category: { id: 'cat-4', name: 'Rechargeable Gadgets', slug: 'rechargeable-gadgets', is_active: true, created_at: '' },
    images: [
      { id: 'img-3', product_id: 'prod-2', url: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600&h=600&fit=crop', alt: 'Portable Fan', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: true, is_trending: true, is_new_arrival: true, is_best_seller: false, is_active: true, in_stock: true,
    rating: 4.6, review_count: 183, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-3',
    name: 'LED Architect Desk Lamp',
    slug: 'led-architect-desk-lamp',
    price: 1899,
    old_price: 3499,
    short_description: 'Touch-control LED desk lamp with 5 brightness levels, USB charging port, and elegant minimalist design.',
    long_description: `The LED Architect Desk Lamp brings professional lighting to your workspace. With 5 brightness levels and 3 color temperatures, you can customize the perfect lighting for any task — from focused work to relaxing reading.

**Key Features:**
- 5 brightness levels + 3 color temperatures
- Touch-sensitive controls
- Built-in USB-A charging port
- 360° flexible arm
- Eye-care flicker-free technology
- Energy efficient LED (50,000 hour lifespan)`,
    category_id: 'cat-3',
    category: { id: 'cat-3', name: 'Desk Setup', slug: 'desk-setup', is_active: true, created_at: '' },
    images: [
      { id: 'img-4', product_id: 'prod-3', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop', alt: 'LED Desk Lamp', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: true, is_trending: false, is_new_arrival: true, is_best_seller: true, is_active: true, in_stock: true,
    rating: 4.7, review_count: 156, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-4',
    name: 'Aroma Humidifier & Diffuser',
    slug: 'aroma-humidifier-diffuser',
    price: 2099,
    old_price: 3499,
    short_description: '300ml ultrasonic humidifier with 7-color LED, whisper-quiet operation, and auto shut-off. Works with essential oils.',
    long_description: `Transform your space into a sanctuary with the Aroma Humidifier & Diffuser. This elegant device combines ultrasonic humidification with aromatherapy, creating the perfect atmosphere for relaxation, sleep, or focused work.

**Benefits:**
- Adds moisture to dry air — great for skin, sinuses & sleep
- Works as an aromatherapy diffuser with essential oils
- 7-color LED ambient lighting
- Auto shut-off when water runs out
- Whisper-quiet at just 20dB
- Covers up to 300 sq ft`,
    category_id: 'cat-2',
    category: { id: 'cat-2', name: 'Lifestyle Essentials', slug: 'lifestyle-essentials', is_active: true, created_at: '' },
    images: [
      { id: 'img-5', product_id: 'prod-4', url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=600&fit=crop', alt: 'Aroma Humidifier', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: false, is_trending: true, is_new_arrival: false, is_best_seller: true, is_active: true, in_stock: true,
    rating: 4.9, review_count: 312, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-5',
    name: 'Deep Tissue Neck Massager',
    slug: 'deep-tissue-neck-massager',
    price: 2999,
    old_price: 5999,
    short_description: 'Wearable EMS neck massager with 15 intensity levels, heat therapy, and intelligent pulse technology for instant relief.',
    long_description: `Say goodbye to neck pain and tension with the Deep Tissue Neck Massager. Using advanced EMS (Electrical Muscle Stimulation) technology combined with gentle heat therapy, it provides professional-grade massage therapy in the comfort of your home.

**Why It Works:**
- 15 intensity levels for precise control
- 3 massage modes: kneading, pulse, combination
- Built-in heat therapy (up to 42°C)
- Rechargeable — 30 days battery life
- Foldable, portable design
- Suitable for neck, shoulder & lower back`,
    category_id: 'cat-2',
    category: { id: 'cat-2', name: 'Lifestyle Essentials', slug: 'lifestyle-essentials', is_active: true, created_at: '' },
    images: [
      { id: 'img-6', product_id: 'prod-5', url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=600&fit=crop', alt: 'Neck Massager', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: true, is_trending: true, is_new_arrival: false, is_best_seller: false, is_active: true, in_stock: true,
    rating: 4.5, review_count: 98, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-6',
    name: 'Portable USB Blender',
    slug: 'portable-usb-blender',
    price: 1799,
    old_price: 2999,
    short_description: 'Mini USB rechargeable blender bottle — 380ml capacity, 6 stainless steel blades, BPA-free. Blend fresh smoothies anywhere.',
    long_description: `The Portable USB Blender makes healthy living effortless. Whether you're at the gym, office, or travelling, enjoy freshly blended smoothies, protein shakes, and juices in seconds.

**Specifications:**
- 380ml BPA-free Tritan bottle
- 6 sharp stainless steel blades
- 4000mAh rechargeable battery — 15+ blends per charge
- USB-C charging
- Powerful 80W motor
- Easy cleaning — blend with water + soap
- Travel-friendly size`,
    category_id: 'cat-2',
    category: { id: 'cat-2', name: 'Lifestyle Essentials', slug: 'lifestyle-essentials', is_active: true, created_at: '' },
    images: [
      { id: 'img-7', product_id: 'prod-6', url: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop', alt: 'USB Blender', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: false, is_trending: true, is_new_arrival: true, is_best_seller: false, is_active: true, in_stock: true,
    rating: 4.4, review_count: 74, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-7',
    name: 'Wireless Car Vacuum Cleaner',
    slug: 'wireless-car-vacuum-cleaner',
    price: 2199,
    old_price: 3999,
    short_description: 'High-power 8000Pa cordless car vacuum with HEPA filter, 2 attachments, and 30-min runtime. Spotlessly clean in seconds.',
    long_description: `Keep your car spotlessly clean with the Wireless Car Vacuum Cleaner. With 8000Pa of powerful suction and a premium HEPA filter, it picks up dust, crumbs, pet hair, and debris from every corner of your vehicle.

**Highlights:**
- 8000Pa cyclone suction power
- HEPA filtration — traps 99.97% of particles
- 2 interchangeable attachments
- 30-minute cordless runtime
- Fast 3-hour charging
- Compact, ergonomic design
- Works on car seats, mats, dashboards`,
    category_id: 'cat-4',
    category: { id: 'cat-4', name: 'Rechargeable Gadgets', slug: 'rechargeable-gadgets', is_active: true, created_at: '' },
    images: [
      { id: 'img-8', product_id: 'prod-7', url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=600&fit=crop', alt: 'Car Vacuum', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: false, is_trending: true, is_new_arrival: false, is_best_seller: true, is_active: true, in_stock: true,
    rating: 4.6, review_count: 128, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
  {
    id: 'prod-8',
    name: 'Deep Tissue Massage Gun',
    slug: 'deep-tissue-massage-gun',
    price: 3999,
    old_price: 7999,
    short_description: '20-speed percussion massage gun with 4 attachments, whisper-quiet motor, and 6-hour battery. Professional recovery at home.',
    long_description: `Recover faster and perform better with the Deep Tissue Massage Gun. Used by professional athletes worldwide, this percussion massager penetrates 10mm deep into muscle tissue to relieve soreness, reduce inflammation, and improve circulation.

**Professional Grade Features:**
- 20 speed settings (1200–3200 RPM)
- 4 interchangeable massage heads
- Ultra-quiet 45dB motor
- 6-hour battery life
- LCD speed display
- Carry case included
- Works on all major muscle groups`,
    category_id: 'cat-2',
    category: { id: 'cat-2', name: 'Lifestyle Essentials', slug: 'lifestyle-essentials', is_active: true, created_at: '' },
    images: [
      { id: 'img-9', product_id: 'prod-8', url: 'https://images.unsplash.com/photo-1593164842249-d74fc06dae05?w=600&h=600&fit=crop', alt: 'Massage Gun', is_thumbnail: true, sort_order: 0 },
    ],
    is_featured: true, is_trending: true, is_new_arrival: true, is_best_seller: false, is_active: true, in_stock: true,
    rating: 4.8, review_count: 203, created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  },
]

export const DEMO_REVIEWS: Review[] = [
  { id: 'rev-1', product_id: 'prod-1', customer_name: 'Ahmed K.', rating: 5, comment: 'Product bohat acha hai, quality bilkul best hai. Recommended!', created_at: new Date().toISOString() },
  { id: 'rev-2', product_id: 'prod-2', customer_name: 'Sara M.', rating: 4, comment: 'Fast delivery, safe packaging aur product exactly jaisa dikhaya gaya. Very happy!', created_at: new Date().toISOString() },
  { id: 'rev-3', product_id: 'prod-3', customer_name: 'Usman A.', rating: 5, comment: 'Al Mehdi is now my favorite store. Trusted and reliable! Will order again.', created_at: new Date().toISOString() },
  { id: 'rev-4', product_id: 'prod-4', customer_name: 'Fatima R.', rating: 5, comment: 'Amazing quality! The humidifier is working perfectly and makes my room feel so fresh.', created_at: new Date().toISOString() },
  { id: 'rev-5', product_id: 'prod-5', customer_name: 'Bilal H.', rating: 4, comment: 'Neck massager se bohot relief mili. Office mein use karta hoon daily. Great product!', created_at: new Date().toISOString() },
]

export const ANNOUNCEMENT_TEXT = '🚚 Cash On Delivery — All Over Pakistan | AL MEHDI STORE — Premium Products • Trusted Quality'
