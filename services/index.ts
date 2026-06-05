import { createClient } from '@/lib/supabase/client'
import { Product, Category, Order, Review } from '@/types'
import { DEMO_PRODUCTS, DEMO_CATEGORIES, DEMO_REVIEWS } from '@/lib/demo-data'

const isSupabaseConfigured = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  return url && url !== 'https://placeholder.supabase.co' && url.includes('supabase.co')
}

// ─── PRODUCTS ─────────────────────────────────────────────
export async function getProducts(filters?: {
  category?: string; featured?: boolean; trending?: boolean;
  new_arrival?: boolean; best_seller?: boolean; limit?: number
}): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    let products = DEMO_PRODUCTS
    if (filters?.featured) products = products.filter(p => p.is_featured)
    if (filters?.trending) products = products.filter(p => p.is_trending)
    if (filters?.new_arrival) products = products.filter(p => p.is_new_arrival)
    if (filters?.best_seller) products = products.filter(p => p.is_best_seller)
    if (filters?.category) products = products.filter(p => p.category_id === filters.category)
    if (filters?.limit) products = products.slice(0, filters.limit)
    return products
  }
  const supabase = createClient()
  let query = supabase.from('products').select(`*, category:categories(*), images:product_images(*)`).eq('is_active', true).order('created_at', { ascending: false })
  if (filters?.featured) query = query.eq('is_featured', true)
  if (filters?.trending) query = query.eq('is_trending', true)
  if (filters?.new_arrival) query = query.eq('is_new_arrival', true)
  if (filters?.best_seller) query = query.eq('is_best_seller', true)
  if (filters?.category) query = query.eq('category_id', filters.category)
  if (filters?.limit) query = query.limit(filters.limit)
  const { data, error } = await query
  if (error) { console.error(error); return DEMO_PRODUCTS }
  return data as Product[]
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) return DEMO_PRODUCTS.find(p => p.slug === slug) || null
  const supabase = createClient()
  const { data, error } = await supabase.from('products')
    .select(`*, category:categories(*), images:product_images(*)`)
    .eq('slug', slug).eq('is_active', true).single()
  if (error) return DEMO_PRODUCTS.find(p => p.slug === slug) || null
  return data as Product
}

// ─── CATEGORIES ───────────────────────────────────────────
export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return DEMO_CATEGORIES
  const supabase = createClient()
  const { data, error } = await supabase.from('categories').select('*').eq('is_active', true).order('name')
  if (error) return DEMO_CATEGORIES
  return data as Category[]
}

// ─── REVIEWS ──────────────────────────────────────────────
export async function getProductReviews(productId: string): Promise<Review[]> {
  if (!isSupabaseConfigured()) return DEMO_REVIEWS.filter(r => r.product_id === productId)
  const supabase = createClient()
  const { data, error } = await supabase.from('reviews').select('*').eq('product_id', productId).order('created_at', { ascending: false })
  if (error) return []
  return data as Review[]
}

export async function submitReview(review: Omit<Review, 'id' | 'created_at'>): Promise<boolean> {
  if (!isSupabaseConfigured()) return true
  const supabase = createClient()
  const { error } = await supabase.from('reviews').insert(review)
  return !error
}

// ─── ORDERS ───────────────────────────────────────────────
export async function createOrder(orderData: {
  order_number: string; customer_name: string; customer_phone: string; customer_email?: string;
  address: string; city: string; notes?: string; subtotal: number; delivery_fee: number; total: number;
  items: Array<{ product_id: string; product_name: string; product_image?: string; price: number; quantity: number; total: number }>
}): Promise<{ success: boolean; order_number: string }> {
  if (!isSupabaseConfigured()) return { success: true, order_number: orderData.order_number }
  const supabase = createClient()
  const { items, ...orderFields } = orderData
  const { data: order, error } = await supabase.from('orders').insert(orderFields).select().single()
  if (error || !order) return { success: false, order_number: '' }
  const orderItems = items.map(item => ({ ...item, order_id: order.id }))
  await supabase.from('order_items').insert(orderItems)
  return { success: true, order_number: order.order_number }
}

export async function getOrders(): Promise<Order[]> {
  if (!isSupabaseConfigured()) return []
  const supabase = createClient()
  const { data, error } = await supabase.from('orders').select(`*, items:order_items(*)`).order('created_at', { ascending: false })
  if (error) return []
  return data as Order[]
}

export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<boolean> {
  if (!isSupabaseConfigured()) return true
  const supabase = createClient()
  const { error } = await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', orderId)
  return !error
}

// ─── SETTINGS ─────────────────────────────────────────────
export async function getSetting(key: string): Promise<string | null> {
  if (!isSupabaseConfigured()) return null
  const supabase = createClient()
  const { data } = await supabase.from('settings').select('value').eq('key', key).single()
  return data?.value || null
}

export async function updateSetting(key: string, value: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return true
  const supabase = createClient()
  const { error } = await supabase.from('settings').upsert({ key, value })
  return !error
}
