import React from 'react'

const steps = [
  { label: 'Order placed', date: '19 Nov', done: true },
  { label: 'Processing', date: '20 Nov', done: true },
  { label: 'Shipped', date: '21 Nov', done: true },
  { label: 'Delivered', date: 'Expected 24 Nov', done: false },
]
const items = [
  { name: 'Wireless Headphones', variant: 'Black', qty: 1, price: 'Rs. 7,999' },
  { name: 'Leather Backpack', variant: 'Brown / M', qty: 2, price: 'Rs. 9,998' },
]

function OrderDetails() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">&larr; Back to orders</a>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Order #10455</h1>
          <p className="mt-1 text-sm text-slate-500">Placed on 19 Nov 2026</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">Shipped</span>
      </div>

      {/* Tracking */}
      <section className="mt-8 rounded-2xl border border-slate-200 p-6">
        <ol className="grid gap-6 sm:grid-cols-4">
          {steps.map((s) => (
            <li key={s.label} className="flex items-start gap-3 sm:flex-col sm:gap-2">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${s.done ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                {s.done ? '✓' : '•'}
              </div>
              <div>
                <p className={`text-sm font-medium ${s.done ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</p>
                <p className="text-xs text-slate-500">{s.date}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-slate-200">
          <h2 className="border-b border-slate-200 px-6 py-4 font-semibold text-slate-900">Items</h2>
          <ul className="divide-y divide-slate-100">
            {items.map((i) => (
              <li key={i.name} className="flex items-center gap-4 px-6 py-4">
                <div className="h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{i.name}</p>
                  <p className="text-sm text-slate-500">{i.variant} · Qty {i.qty}</p>
                </div>
                <p className="font-semibold text-slate-900">{i.price}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900">Delivery address</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Ali Khan<br />House 12, Street 4, Gulgasht Colony<br />Multan, Punjab<br />0300 1234567
            </p>
          </section>
          <section className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900">Payment summary</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Method</dt><dd>Cash on delivery</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>Rs. 17,997</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Delivery</dt><dd>Free</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold"><dt>Total</dt><dd>Rs. 17,997</dd></div>
            </dl>
          </section>
          <button className="w-full rounded-xl border border-rose-200 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50">
            Cancel order
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails
