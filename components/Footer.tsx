
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200">
      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="text-lg font-semibold">ADRFT</div>
          <p className="text-sm text-zinc-600 mt-2">ADRFT — Your Time Is Now</p>
        </div>
        <div>
          <div className="font-semibold mb-3">Shop</div>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li>Tees</li><li>Hoodies</li><li>Hats</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Help</div>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li>Shipping & Returns</li><li>Size Guide</li><li>Contact</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Newsletter</div>
          <form className="flex gap-2">
            <input className="flex-1 border rounded-xl px-3" placeholder="Email address" />
            <button className="btn btn-primary" type="button">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500">© {new Date().getFullYear()} ADRFT</div>
    </footer>
  )
}
