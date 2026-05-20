import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Adnan | DVSA Approved Driving Instructor High Wycombe",
  description:
    "Meet Adnan — fully qualified DVSA approved driving instructor based in High Wycombe, Buckinghamshire. Covering High Wycombe and all surrounding areas. Trusted by 54+ students.",
};

const highlights = [
  { num: "01", label: "DVSA Approved", desc: "Fully qualified by the Driver & Vehicle Standards Agency." },
  { num: "02", label: "New VW Polo", desc: "Teaching in a brand new, comfortable manual VW Polo." },
  { num: "03", label: "Flexible Hours", desc: "Available 7 days a week, including evenings." },
  { num: "04", label: "Local Knowledge", desc: "Knows every test route and road in High Wycombe." },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 to-sky-950 text-white py-20 px-4 text-center">
        <span className="inline-block border border-sky-400/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
          About the Instructor
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Meet Adnan</h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto">Fully qualified DVSA approved instructor — High Wycombe, Buckinghamshire County</p>
      </section>

      {/* Bio */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden h-80 md:h-full relative shadow-md">
            <Image
              src="/adnan.jpg"
              alt="Adnan — DVSA Approved Driving Instructor"
              fill
              className="object-cover object-top"
            />
          </div>
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">DVSA Approved</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-4">Hi, I&apos;m Adnan</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              I am a fully qualified driving instructor, approved by the DVSA, based in High Wycombe,
              Buckinghamshire. I use a brand new VW Polo manual car for all driving lessons. My goal
              is to make every student feel calm, confident, and safe behind the wheel.
            </p>
            <p className="text-slate-600 leading-relaxed mb-7">
              I cover a wide area including High Wycombe, Beaconsfield, Amersham, Chalfont St Peter,
              Gerrards Cross, Marlow, Princess Risborough, St Albans, Luton, Reading, and Isleworth. With a 4.8 star rating and 54+ Google reviews, my students&apos; success
              speaks for itself.
            </p>
            <a
              href="tel:07861704577"
              className="inline-flex items-center gap-2 bg-sky-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-sky-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              Call 07861 704577
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-10">What I Offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.label} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-sky-600 font-bold text-xs">{h.num}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{h.label}</h3>
                <p className="text-sm text-slate-500">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-600 text-white py-14 px-4 text-center">
        <h2 className="text-2xl font-bold mb-3">Ready to book your first lesson?</h2>
        <p className="text-sky-100 text-sm mb-7">Get in touch today — I&apos;ll get back to you quickly.</p>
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
