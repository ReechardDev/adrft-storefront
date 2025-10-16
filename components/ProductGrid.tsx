
import { products, type Product } from '@/lib/products'
import ProductCard from './ProductCard'
export default function ProductGrid({ items }: { items?: Product[] }) {
  const list = items ?? products
  return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{list.map(p => <ProductCard key={p.id} product={p} />)}</div>
}
