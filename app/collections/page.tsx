
import Section from '@/components/Section'
import ProductGrid from '@/components/ProductGrid'
import { products } from '@/lib/products'
export default function CollectionsPage(){ const featured = products.filter(p=>p.featured); return <Section title="Featured Collection"><ProductGrid items={featured}/></Section> }
