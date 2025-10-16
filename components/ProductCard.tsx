
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/products'

export default function ProductCard({ product }: { product: Product }) {
  const img = product.images[0] || '/mock/tee1.svg'
  return (
    <Link href={`/product/${product.slug}`} className="group card">
      <div className="relative w-full aspect-[4/5] bg-zinc-100">
        <Image src={img} alt={product.title} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
      </div>
      <div className="p-4">
        <div className="text-sm text-zinc-500">{product.category}</div>
        <div className="font-medium">{product.title}</div>
        <div className="text-sm mt-1">GHS {product.price}</div>
      </div>
    </Link>
  )
}
