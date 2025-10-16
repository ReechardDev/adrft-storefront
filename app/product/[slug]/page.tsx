
'use client'
import Image from 'next/image'
import Section from '@/components/Section'
import { getProductBySlug } from '@/lib/products'
import { useCart } from '@/lib/cart'
import { useState } from 'react'

export default function ProductPage({ params }: { params: { slug: string }}) {
  const product = getProductBySlug(params.slug)
  const { add } = useCart()
  const [size, setSize] = useState<string | undefined>(undefined)
  if (!product) return <Section title="Not found"><p>Product not found.</p></Section>
  const img = product.images[0] || '/mock/tee1.svg'
  return (
    <Section title={product.title}>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative w-full aspect-[4/5] bg-zinc-100 rounded-2xl overflow-hidden">
          <Image src={img} alt={product.title} fill className="object-cover" />
        </div>
        <div>
          <div className="text-2xl font-semibold">GHS {product.price}</div>
          <p className="text-zinc-600 mt-3">{product.description}</p>
          {product.sizes?.length > 0 && (
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Size</div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSize(s)} className={`btn ${size===s ? 'btn-primary' : ''}`}>{s}</button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6 flex gap-3">
            <button className="btn btn-primary" onClick={() => add(product, size)}>Add to Cart</button>
            <button className="btn" onClick={() => alert('Add to wishlist')}>Wishlist</button>
          </div>
          <div className="mt-8 text-sm text-zinc-600 space-y-2">
            <div>• 3–5 day delivery within Ghana</div>
            <div>• Easy returns within 14 days</div>
            <div>• Secure checkout (Paystack/Flutterwave)</div>
          </div>
        </div>
      </div>
    </Section>
  )
}
