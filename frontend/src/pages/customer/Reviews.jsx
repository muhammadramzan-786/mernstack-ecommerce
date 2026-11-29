import React from 'react'

const reviews = [
  { product: 'Wireless Headphones', rating: 5, date: '25 Nov 2026', text: 'Sound quality is amazing and the battery lasts all day.' },
  { product: 'Leather Backpack', rating: 4, date: '12 Nov 2026', text: 'Looks great and feels sturdy. The zipper could be smoother.' },
]
const toReview = ['Running Shoes', 'Smart Watch Series 5']

function Reviews() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">My reviews</h1>
      <p className="mt-1 text-sm text-slate-500">Share your experience to help other shoppers.</p>

      {/* Write review */}
      <section className="mt-8 rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Write a review</h2>
        <form className="mt-5 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Product</label>
            <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15">
              <option>Select a purchased product</option>
              {toReview.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Rating</label>
            <div className="flex gap-1 text-3xl text-slate-300">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} type="button" aria-label={`${s} stars`} className="transition hover:text-amber-400">★</button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Your review</label>
            <textarea rows={4} placeholder="What did you like or dislike?" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15" />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-950/20">Submit review</button>
          </div>
        </form>
      </section>

      {/* Past reviews */}
      <h2 className="mt-10 text-lg font-semibold text-slate-900">Your past reviews</h2>
      <ul className="mt-4 space-y-4">
        {reviews.map((r) => (
          <li key={r.product} className="rounded-2xl border border-slate-200 p-5">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-slate-900">{r.product}</p>
                  <p className="text-xs text-slate-500">{r.date}</p>
                </div>
                <p className="mt-0.5 text-sm text-amber-500">{'★'.repeat(r.rating)}<span className="text-slate-300">{'★'.repeat(5 - r.rating)}</span></p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.text}</p>
                <div className="mt-3 flex gap-4 text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-500">Edit</button>
                  <button className="text-rose-600 hover:text-rose-500">Delete</button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Reviews
