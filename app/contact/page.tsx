
import Section from '@/components/Section'
export default function ContactPage(){
  return (
    <Section title="Contact">
      <form className="grid gap-3 max-w-lg">
        <input className="border rounded-xl px-3 h-11" placeholder="Name" />
        <input className="border rounded-xl px-3 h-11" placeholder="Email" />
        <textarea className="border rounded-xl px-3 py-2" placeholder="Message" rows={5} />
        <button className="btn btn-primary w-full" type="button" onClick={() => alert('Hook up form handler')}>Send</button>
      </form>
    </Section>
  )
}
