import ProductForm from '@/components/admin/ProductForm'
import { DEMO_PRODUCTS } from '@/lib/demo-data'
import { notFound } from 'next/navigation'
import { use } from 'react'

interface PageProps { params: Promise<{ id: string }> }

export default function EditProductPage({ params }: PageProps) {
  const { id } = use(params)
  const product = DEMO_PRODUCTS.find(p => p.id === id)
  if (!product) notFound()
  return <ProductForm initialData={product} isEdit />
}
