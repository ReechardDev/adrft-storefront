
'use client'
import { useCart } from '@/lib/cart'
export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, remove, clear } = useCart()
  return (
    <div className={open ? 'fixed inset-0 z-50' : 'hidden'}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl p-6 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
        <div className="flex-1 space-y-3 overflow-auto">
          {items.length === 0 && <p className="text-sm text-zinc-500">Cart is empty.</p>}
          {items.map(i => (
            <div key={i.id+ (i.size||'')} className="flex items-center justify-between border rounded-xl p-3">
              <div><div className="font-medium">{i.title}{i.size ? ` – ${i.size}` : ''}</div><div className="text-sm text-zinc-500">x{i.qty}</div></div>
              <div className="flex items-center gap-2"><div>GHS {i.price * i.qty}</div><button className="btn" onClick={() => remove(i.id)}>Remove</button></div>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t mt-4">
          <button className="btn btn-primary w-full" onClick={() => alert('Hook Paystack/Flutterwave here')}>Checkout</button>
          <button className="btn w-full mt-2" onClick={clear}>Clear cart</button>
        </div>
      </div>
    </div>
  )
}
