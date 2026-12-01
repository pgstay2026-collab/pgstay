import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, MapPin } from 'lucide-react'
import Logo from '../components/Logo'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F7F7F3] px-5 py-6 text-[#1C2E24] sm:px-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Logo variant="dark" markSize={32} />
      </header>

      <main className="mx-auto my-auto max-w-md py-16 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1EAE2] px-3.5 py-1 text-xs font-bold text-[#223D2F]">
          <MapPin size={13} />
          <span>404 · Route Not Found</span>
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
          This page isn&apos;t on our campus map.
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#5C6A62]">
          The link may be outdated or moved. Explore verified hostels &amp; PGs near MRU or head back home.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DD] bg-white px-5 py-2.5 text-[13px] font-bold text-[#1C2E24] hover:bg-[#F2F6F3]"
          >
            <ArrowLeft size={14} />
            <span>Back Home</span>
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#192F24]"
          >
            <Compass size={14} />
            <span>Explore Stays</span>
          </Link>
        </div>
      </main>

      <footer className="text-center text-xs text-[#78867E]">
        © 2026 PGStay · Hyderabad, Telangana
      </footer>
    </div>
  )
}
