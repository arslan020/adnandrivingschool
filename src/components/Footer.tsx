import Link from "next/link";

const areas = [
  "High Wycombe", "Beaconsfield", "Amersham", "Slough", "Oxford",
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-sky-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-xs">AD</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm">Adnan Driving School</div>
              <div className="text-sky-400 text-xs">High Wycombe</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-5">
            Adnan Driving School — fully qualified DVSA approved instructor in High Wycombe, Buckinghamshire County. Covering High Wycombe and all surrounding areas.
          </p>
          <a
            href="tel:07861704577"
            className="inline-flex items-center gap-2 text-sky-400 font-semibold text-sm hover:text-sky-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
            </svg>
            07861 704577
          </a>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-5">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {["/", "/about", "/lessons", "/areas", "/contact"].map((href, i) => (
              <li key={href}>
                <Link href={href} className="hover:text-sky-400 transition-colors">
                  {["Home", "About", "Lessons", "Areas", "Contact"][i]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-5">Areas Covered</h3>
          <ul className="text-sm space-y-2.5">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <Link href="/areas" className="inline-block mt-4 text-sky-400 text-xs font-semibold hover:text-sky-300 transition-colors">
            View all areas →
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-800 text-center text-xs text-slate-600 py-5">
        © {new Date().getFullYear()} Adnan Driving School, High Wycombe. All rights reserved.
      </div>
    </footer>
  );
}
