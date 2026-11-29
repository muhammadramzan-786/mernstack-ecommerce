import React from 'react'

const addresses = [
  { label: 'Home', name: 'Ali Khan', line: 'House 12, Street 4, Gulgasht Colony', city: 'Multan, Punjab', phone: '0300 1234567', isDefault: true },
  { label: 'Office', name: 'Ali Khan', line: 'Office 5, Abdali Road', city: 'Multan, Punjab', phone: '0300 1234567', isDefault: false },
]

function Addresses() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">My addresses</h1>
          <p className="mt-1 text-sm text-slate-500">Manage where your orders are delivered.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {addresses.map((a) => (
          <div key={a.label} className="rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-slate-900">{a.label}</h2>
                {a.isDefault && (
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">Default</span>
                )}
              </div>
            </div>
            <div className="mt-3 space-y-0.5 text-sm text-slate-600">
              <p className="font-medium text-slate-900">{a.name}</p>
              <p>{a.line}</p>
              <p>{a.city}</p>
              <p>{a.phone}</p>
            </div>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              <button className="text-indigo-600 hover:text-indigo-500">Edit</button>
              <button className="text-rose-600 hover:text-rose-500">Delete</button>
              {!a.isDefault && <button className="text-slate-500 hover:text-slate-900">Set as default</button>}
            </div>
          </div>
        ))}
      </div>

      <form className="mt-10 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Add new address</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Label</label>
            <input type="text" placeholder="Home, Office..." className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Full name</label>
            <input type="text" placeholder="Ali Khan" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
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
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Province</label>
            <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15">
              <option>Punjab</option>
              <option>Sindh</option>
              <option>Khyber Pakhtunkhwa</option>
              <option>Balochistan</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Postal code</label>
            <input type="text" placeholder="60000" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone</label>
            <input type="tel" placeholder="03XX XXXXXXX" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
          </div>
        </div>
        <label className="mt-5 flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
          Make this my default address
        </label>
        <div className="mt-6 flex justify-end">
          <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-950/20">Save address</button>
        </div>
      </form>
    </div>
  )
}

export default Addresses
