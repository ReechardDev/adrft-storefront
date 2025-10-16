
import Section from '@/components/Section'
import ProductGrid from '@/components/ProductGrid'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <>
      <section className="container mt-6 md:mt-10">
        <div className="card relative overflow-hidden">
          <div className="aspect-[21/9] bg-zinc-100 flex items-center justify-center">
            <div className="text-center p-10">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">ADRFT</h1>
              <p className="mt-3 text-zinc-600 max-w-xl mx-auto tagline">— Your Time Is Now</p>
              <div className="mt-6 flex gap-3 justify-center">
                <Link href="/shop" className="btn btn-primary">Shop Now</Link>
                <Link href="/collections" className="btn">View Collections</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Latest Collection">
        <ProductGrid />
      </Section>

      <Section title="Categories">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="card p-10 text-center">T-Shirts</div>
          <div className="card p-10 text-center">Hoodies</div>
          <div className="card p-10 text-center">Accessories</div>
        </div>
      </Section>
    </>
  )
}
