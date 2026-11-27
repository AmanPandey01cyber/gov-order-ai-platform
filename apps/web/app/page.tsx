import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Government Emblem Banner */}
      <div className="bg-gov-navy-950 text-white text-xs py-1.5 px-4 flex justify-between items-center border-b border-gov-navy-800">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-gov-saffron"></span>
          <span className="font-medium tracking-wide">Government of India | Official Gazette & Orders Portal</span>
        </div>
        <div className="flex items-center space-x-4 text-slate-300">
          <span>Standard English</span>
          <span>|</span>
          <span>हिन्दी (Hindi)</span>
          <span>|</span>
          <span>ਪੰਜਾਬੀ (Punjabi)</span>
        </div>
      </div>

      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gov-navy flex items-center justify-center text-white font-bold text-xl shadow-md">
              🏛️
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gov-navy font-heading">GOV-ORDER AI</h1>
              <p className="text-xs text-slate-500 font-medium">Multilingual Government Order Publishing Platform</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-gov-navy hover:text-gov-navy-700 transition"
            >
              Official Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-md shadow-sm transition"
            >
              Citizen Portal
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 w-full flex flex-col items-center text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gov-navy-100 text-gov-navy-900 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
          Enterprise Architecture Initialized - Stage 1 Ready
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gov-navy tracking-tight max-w-4xl">
          National Digital Infrastructure for Multilingual Government Orders
        </h2>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl">
          Automated document OCR, 8-language AI translation, human officer verification workflows,
          and grounded RAG citizen assistance for government orders and circulars.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link
            href="/orders"
            className="px-6 py-3 bg-gov-navy text-white rounded-md font-semibold hover:bg-gov-navy-800 transition shadow"
          >
            Browse Published Orders
          </Link>
          <Link
            href="/verify"
            className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-md font-semibold hover:bg-slate-50 transition shadow-sm"
          >
            Verify Document Hash & QR
          </Link>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm border-t border-slate-800">
        <p>© 2026 GOV-ORDER AI. Designed & Built as an Enterprise Multilingual Government Platform.</p>
      </footer>
    </div>
  );
}
