import React from 'react'

const tabs = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled']
const orders = [
  { id: '#10482', date: '24 Nov 2026', items: 3, total: 'Rs. 8,498', status: 'Delivered', badge: 'bg-emerald-50 text-emerald-700' },
  { id: '#10455', date: '19 Nov 2026', items: 1, total: 'Rs. 3,200', status: 'Shipped', badge: 'bg-indigo-50 text-indigo-700' },
  { id: '#10391', date: '08 Nov 2026', items: 2, total: 'Rs. 12,499', status: 'Pending', badge: 'bg-amber-50 text-amber-700' },
  { id: '#10312', date: '29 Oct 2026', items: 1, total: 'Rs. 1,850', status: 'Cancelled', badge: 'bg-rose-50 text-rose-700' },
]

function Orders() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">My orders</h1>
      <p className="mt-1 text-sm text-slate-500">Track, return or reorder your purchases.</p>

      <div className="mt-6 flex gap-2 overflow-x-auto border-b border-slate-200">
        {tabs.map((t, i) => (
          <button
            key={t}
            className={`shrink-0 border-b-2 px-4 py-2.5 text-sm font-medium transition ${i === 0 ? 'border-slate-950 text-slate-950' : 'border-transparent text-slate-500 hover:text-slate-900'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-6 space-y-4">
        {orders.map((o) => (
          <li key={o.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />
              <div>
                <p className="font-semibold text-slate-900">Order {o.id}</p>
                <p className="text-sm text-slate-500">{o.date} · {o.items} items</p>
                <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${o.badge}`}>{o.status}</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-6 sm:justify-end">
              <p className="font-semibold text-slate-900">{o.total}</p>
              <a href="#" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-200 py-2">View details</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Orders
