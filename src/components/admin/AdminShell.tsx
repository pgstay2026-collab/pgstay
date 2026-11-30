import React from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Building2,
  ShieldCheck,
  AlertCircle,
  Settings,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react'

const ADMIN_NAV = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Properties', path: '/admin/properties', icon: Building2 },
  { label: 'Verification', path: '/admin/verification', icon: ShieldCheck },
  { label: 'Reports & Feedback', path: '/admin/reports', icon: AlertCircle },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

export default function AdminShell() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#F7F7F3] text-[#202722] font-['Manrope',sans-serif] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      
      {/* ————— TOP ADMIN NAVIGATION BAR ————— */}
      <header className="sticky top-0 z-40 w-full border-b border-[#F0EBE2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Brand & Discreet Admin Badge */}
          <div className="flex items-center gap-4">
            <Link to="/admin" className="flex items-center gap-2">
              <span className="font-['Allerta_Stencil',sans-serif] text-2xl font-bold tracking-tight text-[#202722]">
                YAHIN
              </span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[10.5px] font-bold uppercase tracking-widest">
              <span className="size-1.5 rounded-full bg-[#284B3C]" />
              Internal Admin
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav aria-label="Admin Navigation" className="hidden md:flex items-center gap-1">
            {ADMIN_NAV.map((item) => {
              const isActive = item.exact
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path)
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#284B3C] text-[#F7F7F3] shadow-xs'
                      : 'text-[#727A73] hover:text-[#202722] hover:bg-[#F0EBE2]/60'
                  }`}
                >
                  <Icon size={14} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          {/* Right Action: Return to Student App */}
          <div className="flex items-center gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#F0EBE2] bg-white text-xs font-bold text-[#202722] shadow-xs hover:border-[#284B3C]/40 hover:bg-[#F7F7F3] transition-all"
            >
              <span>Student View</span>
              <ExternalLink size={12} className="text-[#284B3C]" />
            </Link>
          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden border-t border-[#F0EBE2] overflow-x-auto px-4 py-2 gap-1.5 no-scrollbar bg-[#F7F7F3]">
          {ADMIN_NAV.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path)
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#284B3C] text-white shadow-xs'
                    : 'text-[#727A73] hover:text-[#202722] bg-white border border-[#F0EBE2]'
                }`}
              >
                <Icon size={13} strokeWidth={isActive ? 2.4 : 2} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </header>

      {/* ————— MAIN CONTENT AREA ————— */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <Outlet />
      </main>

    </div>
  )
}

