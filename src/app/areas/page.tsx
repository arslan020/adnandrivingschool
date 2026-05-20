import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Areas & Test Centres Covered | Adnan Driving School High Wycombe",
  description:
    "Adnan Driving School covers High Wycombe, Slough, Oxford, Reading, Luton, Watford, Uxbridge, St Albans, Isleworth, Milton Keynes and all DVSA test centres within 60 miles.",
};

const areas = [
  { name: "High Wycombe", desc: "Main base — full knowledge of all test routes and local roads.", primary: true },
  { name: "Beaconsfield", desc: "Covering all areas including Old and New Beaconsfield.", primary: false },
  { name: "Amersham", desc: "Including Old Amersham and Amersham-on-the-Hill.", primary: false },
  { name: "Chalfont St Peter", desc: "And surrounding Chalfonts area.", primary: false },
  { name: "Gerrards Cross", desc: "Full coverage of Gerrards Cross and nearby villages.", primary: false },
  { name: "Marlow", desc: "Marlow town and surrounding countryside roads.", primary: false },
  { name: "Princess Risborough", desc: "And surrounding Risborough area villages.", primary: false },
  { name: "Slough", desc: "Slough town and surrounding areas.", primary: false },
  { name: "Uxbridge", desc: "Uxbridge and surrounding west London areas.", primary: false },
  { name: "Oxford", desc: "Oxford city and surrounding Oxfordshire areas.", primary: false },
  { name: "Reading", desc: "Reading town and surrounding Berkshire areas.", primary: false },
  { name: "Watford", desc: "Watford and surrounding Hertfordshire areas.", primary: false },
  { name: "Hemel Hempstead", desc: "Hemel Hempstead and surrounding areas.", primary: false },
  { name: "St Albans", desc: "St Albans and nearby Hertfordshire areas.", primary: false },
  { name: "Luton", desc: "Luton and surrounding Bedfordshire areas.", primary: false },
  { name: "Milton Keynes", desc: "Milton Keynes and surrounding areas.", primary: false },
  { name: "Harrow", desc: "Harrow and surrounding north-west London areas.", primary: false },
  { name: "Southall", desc: "Southall and surrounding west London areas.", primary: false },
  { name: "Isleworth", desc: "Isleworth and surrounding west London areas.", primary: false },
  { name: "Surrounding Areas", desc: "Not listed? Call to check — coverage may still be available.", primary: false },
];

const testCentres = [
  { name: "High Wycombe", miles: "0 miles" },
  { name: "Slough", miles: "~15 miles" },
  { name: "Uxbridge", miles: "~18 miles" },
  { name: "Southall", miles: "~20 miles" },
  { name: "Reading", miles: "~20 miles" },
  { name: "Oxford (Cowley)", miles: "~25 miles" },
  { name: "Harrow", miles: "~25 miles" },
  { name: "Watford", miles: "~25 miles" },
  { name: "Twickenham", miles: "~25 miles" },
  { name: "Chertsey", miles: "~28 miles" },
  { name: "Hemel Hempstead", miles: "~28 miles" },
  { name: "Kingston (Tolworth)", miles: "~30 miles" },
  { name: "St Albans", miles: "~30 miles" },
  { name: "Milton Keynes", miles: "~32 miles" },
  { name: "Enfield", miles: "~35 miles" },
  { name: "Luton", miles: "~35 miles" },
  { name: "Guildford", miles: "~38 miles" },
  { name: "Norwood (SE London)", miles: "~40 miles" },
  { name: "Mitcham", miles: "~40 miles" },
  { name: "Newbury", miles: "~40 miles" },
  { name: "Isleworth", miles: "~25 miles" },
];

export default function AreasPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 to-sky-950 text-white py-20 px-4 text-center">
        <span className="inline-block border border-sky-400/40 text-sky-300 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
          Coverage Area
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Areas & Test Centres</h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto">Covering High Wycombe and all surrounding areas within 40 miles</p>
      </section>

      {/* Area list */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-3">Areas I Cover</h2>
          <p className="text-center text-slate-500 text-sm mb-10">Pickup and lessons available across all these locations</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {areas.map((area) => (
              <div
                key={area.name}
                className={`rounded-xl p-5 border-2 flex items-start gap-4 ${
                  area.primary
                    ? "border-sky-500 bg-sky-50"
                    : "border-slate-100 bg-slate-50"
                }`}
              >
                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${area.primary ? "bg-sky-500" : "bg-slate-300"}`} />
                <div>
                  <h3 className={`font-semibold flex items-center gap-2 ${area.primary ? "text-sky-700" : "text-slate-800"}`}>
                    {area.name}
                    {area.primary && (
                      <span className="text-xs bg-sky-600 text-white px-2 py-0.5 rounded font-medium">Main Base</span>
                    )}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Centres */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-3">DVSA Test Centres Covered</h2>
          <p className="text-center text-slate-500 text-sm mb-10">
            I can prepare and accompany you to any DVSA test centre within 40 miles of High Wycombe
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {testCentres.map((tc) => (
              <div key={tc.name} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold text-slate-800 text-sm">{tc.name}</span>
                </div>
                <span className="text-xs text-slate-400 pl-6">{tc.miles}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-xs mt-8">
            Don&apos;t see your test centre?{" "}
            <a href="tel:07861704577" className="text-sky-600 font-semibold hover:underline">Call 07861 704577</a>
            {" "}— I&apos;ll confirm if I can cover it.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">Find Us</h2>
          <p className="text-slate-500 mb-8 text-sm text-center">Based in High Wycombe, Buckinghamshire</p>
          <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39675.85!2d-0.7680!3d51.6287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48765f0ddb3e52d1%3A0x2d7e9c5f5e3b6e00!2sHigh%20Wycombe!5e0!3m2!1sen!2suk!4v1000000000000"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="High Wycombe map"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-600 text-white py-14 px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Not sure if I cover your area?</h2>
        <p className="text-sky-100 mb-7 text-sm">Give me a call and I&apos;ll let you know straight away</p>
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
          <a
            href="https://wa.me/447861704577"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-green-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
