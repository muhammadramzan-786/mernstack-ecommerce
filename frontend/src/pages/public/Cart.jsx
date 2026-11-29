import React from 'react'

const items = [
  { name: 'Wireless Headphones', variant: 'Black', price: 'Rs. 7,999', qty: 1 },
  { name: 'Leather Backpack', variant: 'Brown / M', price: 'Rs. 4,999', qty: 2 },
  { name: 'Running Shoes', variant: 'White / 42', price: 'Rs. 6,499', qty: 1 },
]

function Cart() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Shopping cart</h1>
      <p className="mt-1 text-sm text-slate-500">{items.length} items in your cart</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {items.map((i) => (
            <li key={i.name} className="flex gap-4 p-5">
              <div className="h-24 w-24 shrink-0 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <h2 className="font-medium text-slate-900">{i.name}</h2>
                    <p className="text-sm text-slate-500">{i.variant}</p>
                  </div>
                  <p className="font-semibold text-slate-900">{i.price}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-slate-200">
                    <button className="h-9 w-9 text-slate-600 hover:bg-slate-50">-</button>
                    <span className="w-8 text-center text-sm font-medium">{i.qty}</span>
                    <button className="h-9 w-9 text-slate-600 hover:bg-slate-50">+</button>
                  </div>
                  <button className="text-sm font-medium text-rose-600 hover:text-rose-500">Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd className="font-medium text-slate-900">Rs. 24,496</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Delivery</dt><dd className="font-medium text-slate-900">Free</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Discount</dt><dd className="font-medium text-emerald-600">- Rs. 500</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-base">
              <dt className="font-semibold text-slate-900">Total</dt>
              <dd className="font-semibold text-slate-900">Rs. 23,996</dd>
            </div>
          </dl>

          <div className="mt-5 flex gap-2">
            <input type="text" placeholder="Promo code" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
            <button className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-200 px-4">Apply</button>
          </div>

          <a href="#" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-950/20 mt-5 w-full py-3.5">Proceed to checkout</a>
          <a href="#" className="mt-3 block text-center text-sm font-medium text-slate-500 hover:text-slate-900">Continue shopping</a>
        </aside>
      </div>
    </div>
  )
}

export default Cart
