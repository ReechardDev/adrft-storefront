
import Image from 'next/image'
import Section from '@/components/Section'

const shots = [
  { src: '/mock/tee1.svg', quote: 'Your Time Is Now.' },
  { src: '/mock/tee2.svg', quote: 'Built for quiet confidence.' },
  { src: '/mock/tee3.svg', quote: 'Minimal. Intentional. ADRFT.' }
]

export default function LookbookPage() {
  return (
    <Section title="Lookbook">
      <div className="space-y-10">
        {shots.map((s, i) => (
          <figure key={i} className="card overflow-hidden">
            <div className="relative w-full aspect-[16/9] bg-zinc-100">
              <Image src={s.src} alt={"Lookbook " + (i+1)} fill className="object-cover" />
            </div>
            <figcaption className="p-6 text-center text-lg italic text-zinc-700">{s.quote}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
