import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ArrowLeft, ArrowRight, Check, ShieldCheck, Sparkles, AlertCircle, Info, X } from 'lucide-react'
import Logo from '../components/Logo'
import { BrushstrokeAccent } from '../components/common/BrushstrokeAccent'

type AuthMode = 'login' | 'signup'

interface FormErrors {
  name?: string
  email?: string
  password?: string
  terms?: string
}

export default function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [forgotModalOpen, setForgotModalOpen] = useState(false)
  const [demoNotice, setDemoNotice] = useState<string | null>(null)

  const validate = (): boolean => {
    const errs: FormErrors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      errs.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = 'Please enter a valid student email (e.g. name@mru.edu.in).'
    }

    if (!password) {
      errs.password = 'Please enter your password.'
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        errs.name = 'Please enter your full name.'
      }
      if (!agreeTerms) {
        errs.terms = 'Please accept the student community terms.'
      }
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      const message =
        mode === 'login'
          ? `Welcome back! Signing in session for ${email}...`
          : `Student profile initialized for ${name || 'student'}! Redirecting...`
      setDemoNotice(message)

      setTimeout(() => {
        navigate('/explore')
      }, 1200)
    }, 600)
  }

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode)
    setErrors({})
    setDemoNotice(null)
  }

  const autoFillCampusDomain = () => {
    if (!email.includes('@')) {
      setEmail((prev) => (prev ? `${prev}@mru.edu.in` : 'student@mru.edu.in'))
    }
  }

  return (
    <div className="relative min-h-screen bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Background ambient micro-dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(#203D32 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col lg:grid lg:grid-cols-12">
        {/* ————— LEFT: EDITORIAL SHOWCASE (Desktop) ————— */}
        <aside className="relative hidden flex-col justify-between border-r border-[#F0EBE2] bg-[#F0EBE2]/40 p-10 lg:col-span-5 lg:flex xl:col-span-6 xl:p-14 overflow-hidden">
          {/* Subtle Brushstroke Wash Accent */}
          <div className="absolute -top-10 -left-10 w-[450px] h-[300px] pointer-events-none opacity-30 z-0">
            <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
          </div>

          {/* Top navigation */}
          <div className="relative z-10 flex items-center justify-between">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F0EBE2] bg-white px-3.5 py-1.5 text-xs font-bold text-[#202722] shadow-xs hover:border-[#284B3C] transition-all"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
              <span>Back to home</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#284B3C]">
              <span className="size-1.5 rounded-full bg-[#D97757]" />
              MRU Campus Stays
            </span>
          </div>

          {/* Central Editorial Illustration Card */}
          <div className="relative z-10 my-auto py-8">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#F0EBE2] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(40,75,60,0.15)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E8EFE8]">
                <img
                  src="/images/login-illustration.jpg"
                  alt="Editorial student illustration outside an arched door near campus"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#F7F7F3]/90">
                    Maisammaguda • Dulapally
                  </span>
                  <span className="rounded-full bg-[#284B3C]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                    Direct Stays
                  </span>
                </div>
              </div>

              {/* Editorial caption */}
              <div className="px-3 pt-5 pb-2">
                <p className="font-['Allerta_Stencil',sans-serif] text-2xl leading-snug text-[#202722]">
                  Your campus sanctuary <br />
                  <span className="text-[#284B3C]">waiting for you.</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#727A73]">
                  Hostels, PGs, and co-living residences calibrated for students at MRU Hyderabad. Zero broker fees, clear walk times, honest pricing.
                </p>

                {/* Micro-pills */}
                <div className="mt-4 flex flex-wrap gap-2 pt-2 border-t border-[#F0EBE2]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202722]">
                    <ShieldCheck size={13} className="text-[#284B3C]" /> No Brokerage
                  </span>
                  <span className="text-[#727A73]/30">•</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202722]">
                    <Sparkles size={13} className="text-[#D97757]" /> Verified Proximity
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom ticker */}
          <div className="relative z-10 flex items-center justify-between border-t border-[#F0EBE2] pt-4 text-xs text-[#727A73]">
            <p>© 2026 YAHIN • Student Accommodations</p>
            <p className="font-bold text-[#202722]">MRU Campus, Hyderabad</p>
          </div>
        </aside>

        {/* ————— RIGHT: AUTHENTICATION FORM ————— */}
        <main className="flex flex-1 flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-14 xl:col-span-6 xl:p-16">
          {/* Mobile top bar */}
          <div className="flex items-center justify-between lg:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202722] hover:text-[#284B3C]"
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </Link>
            <Logo variant="dark" markSize={30} />
          </div>

          {/* Desktop Logo Header */}
          <div className="hidden lg:block">
            <Logo variant="dark" markSize={36} />
          </div>

          {/* Centered form container */}
          <div className="mx-auto my-auto w-full max-w-md py-8">
            {/* Top Prototype Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#284B3C]/15 bg-[#E8EFE8] px-3 py-1">
              <span className="size-1.5 rounded-full bg-[#284B3C] animate-pulse" />
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#284B3C]">
                Student Portal Access
              </span>
            </div>

            {/* Simulated Success / Transition Banner */}
            <AnimatePresence>
              {demoNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-[#284B3C]/30 bg-[#E8EFE8] p-4 text-xs font-semibold text-[#284B3C]"
                >
                  <Check size={18} className="mt-0.5 shrink-0" />
                  <p className="leading-snug">{demoNotice}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header Titles */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl tracking-tight text-[#202722] sm:text-4xl">
                  {mode === 'login' ? (
                    <>
                      Welcome{' '}
                      <span className="relative inline-block text-[#284B3C]">
                        Back.
                        <BrushstrokeAccent
                          variant="underline"
                          color="coral"
                          className="absolute -bottom-1.5 left-0 w-full h-3"
                        />
                      </span>
                    </>
                  ) : (
                    <>
                      Create Your{' '}
                      <span className="relative inline-block text-[#284B3C]">
                        Account.
                        <BrushstrokeAccent
                          variant="underline"
                          color="coral"
                          className="absolute -bottom-1.5 left-0 w-full h-3"
                        />
                      </span>
                    </>
                  )}
                </h1>
                <p className="mt-2 text-xs sm:text-sm font-normal text-[#727A73]">
                  {mode === 'login'
                    ? 'Log in to view your saved stays, preferences, and visit requests.'
                    : 'Join fellow students discovering verified stays near campus.'}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Auth Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
              {/* Full Name (Sign Up only) */}
              <AnimatePresence initial={false}>
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-1">
                      <label
                        htmlFor="name"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                        }}
                        placeholder="e.g. Aarav Sharma"
                        className={`w-full rounded-2xl border bg-white px-4 py-3 text-xs font-medium text-[#202722] placeholder:text-[#727A73]/40 transition-all focus:outline-none ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#F0EBE2] focus:border-[#284B3C]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                          <AlertCircle size={13} /> {errors.name}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Address with campus domain auto-fill */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73]"
                  >
                    Student Email
                  </label>
                  {!email.includes('@mru.edu.in') && (
                    <button
                      type="button"
                      onClick={autoFillCampusDomain}
                      className="text-[11px] font-semibold text-[#284B3C] hover:underline"
                    >
                      + @mru.edu.in
                    </button>
                  )}
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="student@mru.edu.in or personal email"
                  autoComplete="email"
                  className={`w-full rounded-2xl border bg-white px-4 py-3 text-xs font-medium text-[#202722] placeholder:text-[#727A73]/40 transition-all focus:outline-none ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#F0EBE2] focus:border-[#284B3C]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle size={13} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="password"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73]"
                  >
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setForgotModalOpen(true)}
                      className="text-[11px] font-semibold text-[#D97757] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                    }}
                    placeholder="Enter your password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    className={`w-full rounded-2xl border bg-white px-4 py-3 pr-12 text-xs font-medium text-[#202722] placeholder:text-[#727A73]/40 transition-all focus:outline-none ${
                      errors.password
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#F0EBE2] focus:border-[#284B3C]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#727A73] hover:text-[#202722]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle size={13} /> {errors.password}
                  </p>
                )}
              </div>

              {/* Remember me (Login) or Agree to Terms (Signup) */}
              <div className="pt-1">
                {mode === 'login' ? (
                  <label className="group inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="size-4 rounded border-[#F0EBE2] text-[#284B3C] accent-[#284B3C]"
                    />
                    <span className="text-xs font-medium text-[#727A73] group-hover:text-[#202722]">
                      Remember my login on this device
                    </span>
                  </label>
                ) : (
                  <div>
                    <label className="group inline-flex cursor-pointer items-start gap-2">
                      <input
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => {
                          setAgreeTerms(e.target.checked)
                          if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }))
                        }}
                        className="mt-0.5 size-4 rounded border-[#F0EBE2] text-[#284B3C] accent-[#284B3C]"
                      />
                      <span className="text-xs font-normal text-[#727A73] group-hover:text-[#202722]">
                        I agree to the YAHIN Student Living guidelines and community standards.
                      </span>
                    </label>
                    {errors.terms && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                        <AlertCircle size={13} /> {errors.terms}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex w-full items-center justify-center gap-2 rounded-full bg-[#284B3C] py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#203D32] transition-colors disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                    </span>
                  ) : (
                    <>
                      <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Toggle Login <-> Sign Up */}
            <div className="mt-8 border-t border-[#F0EBE2] pt-6 text-center">
              {mode === 'login' ? (
                <p className="text-xs text-[#727A73]">
                  New to YAHIN accommodations?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-bold text-[#284B3C] underline underline-offset-4 hover:text-[#203D32]"
                  >
                    Create an account
                  </button>
                </p>
              ) : (
                <p className="text-xs text-[#727A73]">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-bold text-[#284B3C] underline underline-offset-4 hover:text-[#203D32]"
                  >
                    Sign in here
                  </button>
                </p>
              )}
            </div>

            {/* Guest Continue */}
            <div className="mt-3 text-center">
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#727A73] hover:text-[#202722]"
              >
                <span>Continue browsing as guest</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Bottom Security notice */}
          <div className="mx-auto flex max-w-md items-center justify-center gap-2 text-center text-[11px] font-semibold text-[#727A73]/70">
            <ShieldCheck size={14} className="text-[#284B3C]" />
            <span>MRU Campus Student Housing Directory • Verified Listings Only</span>
          </div>
        </main>
      </div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {forgotModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setForgotModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-[#F0EBE2] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]"
              >
                <X size={16} />
              </button>

              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#E8EFE8] text-[#284B3C]">
                <Info size={22} />
              </div>

              <h2 className="mt-4 font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
                Password Reset
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#727A73]">
                In this preview build, student accounts can sign in directly with their MRU email without resetting passwords.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="w-full rounded-full bg-[#284B3C] py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Return to sign in
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
