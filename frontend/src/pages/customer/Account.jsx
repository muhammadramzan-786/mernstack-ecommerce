import React from 'react'

const stats = [
  { label: 'Total orders', value: '12' },
  { label: 'Pending orders', value: '2' },
  { label: 'Saved addresses', value: '3' },
  { label: 'Reviews written', value: '5' },
]
const orders = [
  { id: '#10482', date: '24 Nov 2026', total: 'Rs. 8,498', status: 'Delivered', badge: 'bg-emerald-50 text-emerald-700' },
  { id: '#10455', date: '19 Nov 2026', total: 'Rs. 3,200', status: 'Shipped', badge: 'bg-indigo-50 text-indigo-700' },
  { id: '#10391', date: '08 Nov 2026', total: 'Rs. 12,499', status: 'Pending', badge: 'bg-amber-50 text-amber-700' },
]
const links = ['My profile', 'My addresses', 'My orders', 'My reviews']

function Account() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-xl font-semibold text-indigo-700">AK</div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Hello, Ali Khan</h1>
          <p className="text-sm text-slate-500">ali@example.com</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 p-5">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-3xl font-semibold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_260px]">
        <section className="rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-semibold text-slate-900">Recent orders</h2>
            <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View all</a>
          </div>
          <ul className="divide-y divide-slate-100">
            {orders.map((o) => (
              <li key={o.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-medium text-slate-900">{o.id}</p>
                  <p className="text-sm text-slate-500">{o.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{o.total}</p>
                  <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${o.badge}`}>{o.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="rounded-2xl border border-slate-200 p-3">
          {links.map((l) => (
            <a key={l} href="#" className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              {l}
            </a>
          ))}
          <button className="mt-1 block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50">
            Log out
          </button>
        </aside>
      </div>
    </div>
  )
}

export default Account
