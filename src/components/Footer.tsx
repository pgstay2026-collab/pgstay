import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Instagram, Linkedin } from 'lucide-react'

// Authentic student stories
const STORIES = [
  {
    quote: '“YAHIN made it so easy to find a place near campus. Saved me tons of time and stress!”',
    author: '— Priya S., MRU Student',
    photo: '/images/real-students.jpg',
  },
  {
    quote: '“Found my co-living room in Sector 43 in less than 20 minutes. No broker spam, just honest pricing.”',
    author: '— Rohan M., 2nd Year B.Tech',
    photo: '/images/real-students.jpg',
  },
  {
    quote: '“Having the exact walking distance from MRU Gate 1 helped me choose a stay with zero daily commute hassle.”',
    author: '— Ananya K., Design Student',
    photo: '/images/real-students.jpg',
  },
]

export default function Footer() {
  const [currentIdx, setCurrentIdx] = useState(0)

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % STORIES.length)
  }

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + STORIES.length) % STORIES.length)
  }

  const story = STORIES[currentIdx]

  return (
    <footer className="relative bg-[#1F3E30] text-white overflow-hidden">
      
      {/* ————— TOP ORGANIC WAVE CUT-OUT ————— */}
      <div className="w-full overflow-hidden leading-none -mt-1 bg-transparent">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 text-[#F7F7F3] fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0 0C320 38 720 48 1080 20C1240 7.5 1360 2 1440 0V48H0V0Z" />
        </svg>
      </div>

      {/* ————— REAL STUDENTS, REAL STORIES TESTIMONIAL BANNER ————— */}
      <section aria-label="Student stories" className="mx-auto max-w-7xl px-5 sm:px-8 pt-6 pb-12 lg:pt-8 lg:pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-[#284B3C] border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px] sm:min-h-[340px]">
            
            {/* Left: Candid Students Photography with diagonal organic clip on desktop */}
            <div className="relative lg:col-span-5 h-56 sm:h-72 lg:h-auto overflow-hidden">
              <img
                src={story.photo}
                alt="Students chatting outside near campus"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#284B3C]/40 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Right: Forest Green Quote Container */}
            <div className="relative lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 lg:p-12 text-white">
              <div>
                {/* Eyebrow */}
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.24em] text-white/70 mb-4">
                  Real Students, Real Stories.
                </span>

                {/* Primary Quote */}
                <blockquote className="font-['Allerta_Stencil',serif] text-xl sm:text-2xl lg:text-[1.85rem] leading-[1.3] text-white font-normal">
                  {story.quote}
                </blockquote>

                {/* Author Attribution */}
                <p className="mt-4 text-xs sm:text-sm font-medium text-white/80">
                  {story.author}
                </p>
              </div>

              {/* Bottom Controls Row: Slider indicator + Circular Arrow Buttons */}
              <div className="mt-8 pt-4 flex items-center justify-between">
                {/* Carousel Indicator Dots */}
                <div className="flex items-center gap-2">
                  {STORIES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`transition-all rounded-full ${
                        idx === currentIdx
                          ? 'w-6 h-1.5 bg-white'
                          : 'size-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>

                {/* Circular Navigation Buttons */}
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:bg-white/10 hover:border-white/50 active:scale-95"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:bg-white/10 hover:border-white/50 active:scale-95"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ————— FOOTER NAVIGATION & BRANDING ————— */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-10">
        
        {/* Top Row: Logo & Tagline | Navigation Links | Socials */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6">
          
          {/* Brand Wordmark & Tagline */}
          <div>
            <span className="font-['Allerta_Stencil',sans-serif] text-2xl font-bold tracking-tight text-white block">
              YAHIN
            </span>
            <p className="text-xs text-white/60 font-medium mt-0.5">
              Better Stays. Brighter Tomorrows.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex items-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-white transition-colors">
                  Explore
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <Link to="/explore" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4 text-white/80">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Instagram size={18} />
            </a>

            {/* X (formerly Twitter) Icon */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X (formerly Twitter)"
              className="hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Thin Divider Line */}
        <div className="border-t border-white/10 my-4" />

        {/* Bottom Legal & Copyright Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] text-white/50 font-normal">
          <p>© 2026 YAHIN. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link to="/admin" className="hover:text-white transition-colors opacity-80 hover:opacity-100">
              Admin Ops
            </Link>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>

    </footer>
  )
}
