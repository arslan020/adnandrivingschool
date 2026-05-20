import Link from "next/link";

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
    </svg>
  );
}

const stats = [
  { value: "4.8★", label: "Google Rating" },
  { value: "54+", label: "Five-Star Reviews" },
  { value: "DVSA", label: "Approved Instructor" },
  { value: "7 Days", label: "Weekly Availability" },
];

const features = [
  { num: "01", title: "New VW Polo", desc: "Modern manual car with dual controls — comfortable, reliable, and safe for every lesson." },
  { num: "02", title: "DVSA Approved", desc: "Fully qualified and registered with the Driver and Vehicle Standards Agency." },
  { num: "03", title: "Local Expert", desc: "In-depth knowledge of High Wycombe test routes and local road conditions." },
  { num: "04", title: "4.8 Star Rated", desc: "Trusted by 54+ students with consistent five-star Google reviews." },
];

const reviews = [
  {
    name: "Amar Chaudhary",
    text: "Adnan is a very good driving instructor and very punctual. He will teach you the best techniques for manoeuvres and also how to be a safe driver for life. He is also very patient and has a good sense of humour. I passed the test with just 1 minor.",
    stars: 5,
  },
  {
    name: "Adeeba",
    text: "Adnan is a really good driving instructor. He explains things clearly, is very patient, and knows exactly when to push you to improve. His approach helped build my confidence and ultimately helped me pass my driving test. I would highly recommend him to anyone learning to drive.",
    stars: 5,
  },
  {
    name: "Abdul Wasay",
    text: "Alhumdullilah I passed my test with adnan bhai. He helped me alot with my driving skill, without his classes and hardwork I'm unable to pass my test. Thanks alot.",
    stars: 5,
  },
  {
    name: "Abu Azaam",
    text: "Best instructor ever. I've had a couple different teachers, and I singlehandedly made the most progress with Uncle Adnan here. Not interested in wasting your time, just interested in teaching you properly and making you fit for the road. Don't go for anyone else, trust me.",
    stars: 5,
  },
  {
    name: "Rahim Sultan",
    text: "Had great couple of lessons with Adnan Sir. Learnt a lot in very less time. Passed in my first try with only 1 minor. Perfect overall experience and outcome. Couldn't have been better!",
    stars: 5,
  },
  {
    name: "Jawad Ahmad",
    text: "Sir Adnan is an exceptional driving instructor. His patience, clear instructions, and supportive approach made all the difference. Thanks to him, I passed my test with confidence. Highly recommend!",
    stars: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-sky-950 text-white py-28 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block border border-sky-400/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
            DVSA Approved Instructor · High Wycombe
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Learn to Drive with<br />
            <span className="text-sky-400">Confidence</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Adnan Driving School in High Wycombe — fully qualified, DVSA approved instructor. Covering all of Buckinghamshire County and surrounding areas in a brand new VW Polo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:07861704577"
              className="inline-flex items-center justify-center gap-2.5 bg-sky-500 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-sky-400 transition-colors"
            >
              <PhoneIcon />
              Call 07861 704577
            </a>
            <a
              href="https://wa.me/447861704577"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-green-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book a Lesson
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-100 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-sky-600">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-3">
            Why Choose Adnan Driving School?
          </h2>
          <p className="text-center text-slate-500 mb-12 text-sm">High-quality instruction, real results.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-sky-600 font-bold text-xs">{f.num}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-3">Student Reviews</h2>
          <p className="text-center text-slate-500 mb-12 text-sm">4.8 stars across 54+ Google reviews.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.name} className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <div className="text-amber-400 text-sm mb-3">{"★".repeat(r.stars)}</div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                <div className="font-semibold text-slate-900 text-sm">— {r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-600 text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">Ready to Start Your Driving Journey?</h2>
        <p className="text-sky-100 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
          Lessons available 7 days a week. Call now or send a message and I&apos;ll be in touch shortly.
        </p>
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
