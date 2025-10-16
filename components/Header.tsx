
'use client'
import Link from 'next/link'
import { useState } from 'react'
import CartDrawer from './cart/CartDrawer'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-zinc-200">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold tracking-tight">ADRFT</Link>
        <nav className="hidden md:flex gap-6">
          <Link className="nav-link" href="/shop">Shop</Link>
          <Link className="nav-link" href="/collections">Collections</Link>
          <Link className="nav-link" href="/lookbook">Lookbook</Link>
          <Link className="nav-link" href="/about">About</Link>
          <Link className="nav-link" href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="btn" onClick={() => setOpen(true)}>Cart</button>
          <button className="md:hidden btn" onClick={() => alert('Add mobile menu')}>Menu</button>
        </div>
      </div>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
