
export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container my-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  )
}
