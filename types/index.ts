export interface Product {
  id: string
  name: string
  slug: string
  price: number
  old_price?: number
  short_description: string
  long_description?: string
  category_id: string
  category?: Category
  images?: ProductImage[]
  is_featured: boolean
  is_trending: boolean
  is_new_arrival: boolean
  is_best_seller: boolean
  is_active: boolean
  in_stock: boolean
  rating: number
  review_count: number
  created_at: string
  updated_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  url: string
  alt?: string
  is_thumbnail: boolean
  sort_order: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image_url?: string
  is_active: boolean
  created_at: string
}

export interface Banner {
  id: string
  title: string
  subtitle?: string
  cta_text?: string
  cta_link?: string
  image_url: string
  is_active: boolean
  sort_order: number
}

export interface Review {
  id: string
  product_id: string
  customer_name: string
  rating: number
  comment: string
  created_at: string
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email?: string
  address: string
  city: string
  notes?: string
  subtotal: number
  delivery_fee: number
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  items?: OrderItem[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  product_image?: string
  price: number
  quantity: number
  total: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Settings {
  id: string
  key: string
  value: string
}

export interface AnnouncementBar {
  text: string
  is_active: boolean
}
