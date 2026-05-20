import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driving Lessons & Prices | Adnan Driving School High Wycombe",
  description:
    "Manual driving lessons in High Wycombe. Block booking discounts available. New VW Polo, DVSA approved instructor. Call 07861 704577 to book.",
};

const packages = [
  {
    title: "Single Lesson",
    duration: "1 Hour",
    badge: null,
    features: ["1-hour lesson", "New VW Polo", "Flexible scheduling", "Progress feedback"],
    cta: "Get a Quote",
  },
  {
    title: "Starter Pack",
    duration: "5 Hours",
    badge: "Most Popular",
    features: ["5 hours total", "Save on single price", "Structured lesson plan", "Test route practice"],
    cta: "Get a Quote",
  },
  {
    title: "Intensive Pack",
    duration: "10 Hours",
    badge: "Best Value",
    features: ["10 hours total", "Best value saving", "Full test preparation", "Mock test included"],
    cta: "Get a Quote",
  },
];

const included = [
  { text: "New VW Polo manual car with dual controls" },
  { text: "DVSA approved, fully qualified instructor" },
  { text: "High Wycombe test route practice" },
  { text: "Theory test advice and guidance" },
  { text: "Flexible 7-day scheduling including evenings" },
  { text: "Support between lessons via phone" },
];

export default function LessonsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 to-sky-950 text-white py-20 px-4 text-center">
        <span className="inline-block border border-sky-400/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
          Driving Lessons
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Lesson Packages</h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto">Professional manual lessons in a brand new VW Polo</p>
      </section>

      {/* Packages */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-slate-500 mb-10 text-sm">Call for current pricing — block bookings save you money</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <div
                key={p.title}
                className={`relative bg-white rounded-xl p-8 flex flex-col border-2 ${
                  p.badge === "Most Popular" ? "border-sky-500 shadow-md" : "border-slate-200"
                }`}
              >
                {p.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-sky-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                    {p.badge}
                  </span>
                )}
                <div className="text-xl font-bold text-slate-900">{p.title}</div>
                <div className="text-sky-600 font-semibold text-sm mt-1 mb-6">{p.duration}</div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-slate-600 flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/447861704577"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-xs mt-8">
            Call <a href="tel:07861704577" className="text-sky-600 font-semibold hover:underline">07861 704577</a> to discuss pricing and availability
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-10">What&apos;s Included</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {included.map((item) => (
              <div key={item.text} className="flex items-start gap-3 border border-slate-100 rounded-xl p-4 bg-slate-50">
                <svg className="w-5 h-5 text-sky-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-600 text-white py-14 px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Ready to book?</h2>
        <p className="text-sky-100 mb-7 text-sm">Available 7 days a week — get in touch today</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:07861704577"
            className="inline-flex items-center justify-center gap-2 bg-white text-sky-700 font-bold px-8 py-3.5 rounded-lg hover:bg-sky-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
            </svg>
            07861 704577
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            Book Online
          </Link>
        </div>
      </section>
    </>
  );
}
