"use client";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", area: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const areas = [
    "High Wycombe", "Beaconsfield", "Amersham", "Chalfont St Peter",
    "Gerrards Cross", "Marlow", "Princess Risborough", "Other",
  ];

  const contactItems = [
    {
      label: "Phone",
      value: "07861 704577",
      href: "tel:07861704577",
      icon: (
        <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
        </svg>
      ),
    },
    {
      label: "Location",
      value: "High Wycombe, Buckinghamshire",
      href: null,
      icon: (
        <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: "Hours",
      value: "7 days a week, up to 7pm",
      href: null,
      icon: (
        <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Google Rating",
      value: "4.8 ★ — 54 reviews",
      href: null,
      icon: (
        <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
  ];

  const inputClass = "w-full border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-colors";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 to-sky-950 text-white py-20 px-4 text-center">
        <span className="inline-block border border-sky-400/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
          Get in Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Book a Lesson</h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto">I&apos;ll get back to you as quickly as possible</p>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

          {/* Contact details */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Contact Details</h2>
            <div className="space-y-3">
              {contactItems.map((item) => {
                const inner = (
                  <div className="flex items-center gap-4 bg-white rounded-xl p-5 border border-slate-200 hover:border-sky-200 transition-colors">
                    <div className="w-10 h-10 bg-sky-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{item.label}</div>
                      <div className="text-slate-500 text-sm mt-0.5">{item.value}</div>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href}>{inner}</a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Send a Message</h2>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <svg className="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-bold text-green-700 mb-2">Message Sent!</h3>
                <p className="text-green-600 text-sm">
                  Thank you {form.name}! I&apos;ll be in touch very soon.
                  <br />Or call directly:{" "}
                  <a href="tel:07861704577" className="font-bold underline">07861 704577</a>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className={labelClass}>Full Name <span className="text-slate-400">*</span></label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange}
                    placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone Number <span className="text-slate-400">*</span></label>
                  <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                    placeholder="07xxx xxxxxx" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@example.com" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Your Area <span className="text-slate-400">*</span></label>
                  <select name="area" required value={form.area} onChange={handleChange} className={inputClass}>
                    <option value="">Select your area</option>
                    {areas.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Message</label>
                  <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                    placeholder="Any questions or preferred lesson times..."
                    className={`${inputClass} resize-none`} />
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-600 text-white font-semibold py-3.5 rounded-lg hover:bg-sky-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
