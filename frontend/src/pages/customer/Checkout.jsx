import React from 'react'

const items = [
  { name: 'Wireless Headphones', qty: 1, price: 'Rs. 7,999' },
  { name: 'Leather Backpack', qty: 2, price: 'Rs. 9,998' },
  { name: 'Running Shoes', qty: 1, price: 'Rs. 6,499' },
]
const payments = [
  { id: 'cod', title: 'Cash on delivery', text: 'Pay when your order arrives' },
  { id: 'card', title: 'Debit / credit card', text: 'Visa, Mastercard' },
  { id: 'wallet', title: 'Mobile wallet', text: 'JazzCash, Easypaisa' },
]

function Checkout() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Checkout</h1>

      <form className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Shipping */}
          <section className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Shipping details</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Full name</label>
                <input type="text" placeholder="Ali Khan" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone</label>
                <input type="tel" placeholder="03XX XXXXXXX" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Street address</label>
                <input type="text" placeholder="House no, street, area" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">City</label>
                <input type="text" placeholder="Multan" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Postal code</label>
                <input type="text" placeholder="60000" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
              </div>
            </div>
            <a href="#" className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500">
              Use a saved address
            </a>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Payment method</h2>
            <div className="mt-5 space-y-3">
              {payments.map((p, i) => (
                <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50/40">
                  <input type="radio" name="payment" defaultChecked={i === 0} className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{p.title}</p>
                    <p className="text-xs text-slate-500">{p.text}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 p-6">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Order notes (optional)</label>
            <textarea rows={3} placeholder="Any special instructions for delivery" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Your order</h2>
          <ul className="mt-5 space-y-4">
            {items.map((i) => (
              <li key={i.name} className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{i.name}</p>
                  <p className="text-xs text-slate-500">Qty {i.qty}</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{i.price}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd className="font-medium">Rs. 24,496</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Delivery</dt><dd className="font-medium">Free</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-base">
              <dt className="font-semibold">Total</dt><dd className="font-semibold">Rs. 24,496</dd>
            </div>
          </dl>
          <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-950/20 mt-6 w-full py-3.5">Place order</button>
        </aside>
      </form>
    </div>
  )
}

export default Checkout
