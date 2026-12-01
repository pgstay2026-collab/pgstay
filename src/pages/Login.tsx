import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  User,
  X,
} from 'lucide-react'
import Logo from '../components/Logo'
import { setAuthSession } from '../utils/authSession'
import {
  sendRegistrationOtp,
  signInWithFacebook,
  signInWithGoogle,
  verifyRegistrationOtp,
  type OAuthProvider,
} from '../utils/authProviders'

type AuthMode = 'login' | 'signup'
type SignupStep = 1 | 2 | 3

interface FormErrors {
  name?: string
  phone?: string
  age?: string
  email?: string
  password?: string
  confirmPassword?: string
  terms?: string
  otp?: string
}

const CAROUSEL_STAYS = [
  {
    name: 'Sri Sai Premium Hostel',
    area: 'Maisammaguda, Near MRU',
    distance: '1.2 km from gate',
    price: '₹7,500',
    rating: '4.6',
    tag: 'Boys · AC & Mess',
    image: '/images/stay-1.jpg',
  },
  {
    name: 'Deccan Scholar Residency',
    area: 'MRU Main Gate Road',
    distance: '0.5 km from gate',
    price: '₹9,200',
    rating: '4.8',
    tag: 'Co-ed · 500 Mbps Wi-Fi',
    image: '/images/stay-3.jpg',
  },
  {
    name: 'Maisammaguda Nest PG',
    area: 'Maisammaguda, Hyderabad',
    distance: '0.7 km from gate',
    price: '₹7,800',
    rating: '4.7',
    tag: 'Girls · 3 Meals Included',
    image: '/images/stay-2.jpg',
  },
  {
    name: 'Kompally Elite Co-Living',
    area: 'Kompally Main Road',
    distance: '1.9 km from gate',
    price: '₹11,800',
    rating: '4.8',
    tag: 'Co-living · Study Lounge',
    image: '/images/hero-building.jpg',
  },
]

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTarget = searchParams.get('redirect') || '/explore'

  const [mode, setMode] = useState<AuthMode>('login')
  const [signupStep, setSignupStep] = useState<SignupStep>(1)

  // Shared & Step 1 fields
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')

  // Step 2 fields
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [agreeTerms, setAgreeTerms] = useState(false)

  // Step 3 OTP fields
  const [otpDigits, setOtpDigits] = useState(['', '', '', ''])
  const [resendTimer, setResendTimer] = useState(0)
  const otpRefs = useRef<Array<HTMLInputElement | null>>([])

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [socialLoading, setSocialLoading] = useState<OAuthProvider | null>(null)
  const [forgotModalOpen, setForgotModalOpen] = useState(false)
  const [demoNotice, setDemoNotice] = useState<string | null>(null)

  const [slideIdx, setSlideIdx] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  useEffect(() => {
    if (carouselPaused) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CAROUSEL_STAYS.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [carouselPaused])

  useEffect(() => {
    if (resendTimer <= 0) return
    const t = window.setTimeout(() => setResendTimer((v) => v - 1), 1000)
    return () => window.clearTimeout(t)
  }, [resendTimer])

  const currentSlide = CAROUSEL_STAYS[slideIdx]

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode)
    setSignupStep(1)
    setErrors({})
    setDemoNotice(null)
  }

  const autoFillCampusDomain = () => {
    if (!email.includes('@')) {
      setEmail((prev) => (prev ? `${prev}@mru.edu.in` : 'student@mru.edu.in'))
    }
  }

  const validateLogin = (): boolean => {
    const errs: FormErrors = {}
    if (!email.trim()) {
      errs.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Enter a valid email (e.g. name@mru.edu.in).'
    }
    if (!password) {
      errs.password = 'Please enter your password.'
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateSignupStep1 = (): boolean => {
    const errs: FormErrors = {}
    if (!name.trim()) errs.name = 'Please enter your full name.'
    const cleanPhone = phone.replace(/\D/g, '')
    if (!cleanPhone) {
      errs.phone = 'Please enter your phone number.'
    } else if (cleanPhone.length < 10) {
      errs.phone = 'Enter a valid 10-digit mobile number.'
    }
    const ageNum = Number(age)
    if (!age.trim()) {
      errs.age = 'Required.'
    } else if (!Number.isInteger(ageNum) || ageNum < 16 || ageNum > 60) {
      errs.age = 'Age 16–60.'
    }
    if (!email.trim()) {
      errs.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Enter a valid email (e.g. name@mru.edu.in).'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateSignupStep2 = (): boolean => {
    const errs: FormErrors = {}
    if (!password) {
      errs.password = 'Create a password.'
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = 'Passwords do not match.'
    }
    if (!agreeTerms) {
      errs.terms = 'Please accept the student community guidelines.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validateLogin()) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setAuthSession({
        email: email.trim(),
        name: email.trim().split('@')[0] || 'Student',
      })
      setDemoNotice(`Welcome back! Signing in session for ${email}...`)
      setTimeout(() => navigate(redirectTarget), 800)
    }, 450)
  }

  const handleSignupNext = async (e: FormEvent) => {
    e.preventDefault()
    if (signupStep === 1) {
      if (!validateSignupStep1()) return
      setErrors({})
      setSignupStep(2)
      return
    }
    if (signupStep === 2) {
      if (!validateSignupStep2()) return
      setIsSubmitting(true)
      await sendRegistrationOtp(email.trim())
      setIsSubmitting(false)
      setErrors({})
      setOtpDigits(['', '', '', ''])
      setResendTimer(30)
      setSignupStep(3)
      setTimeout(() => otpRefs.current[0]?.focus(), 120)
      return
    }
    // Step 3: Verify 4-digit OTP
    const code = otpDigits.join('')
    if (!/^\d{4}$/.test(code)) {
      setErrors({ otp: 'Please enter all 4 digits sent to your email.' })
      return
    }
    setIsSubmitting(true)
    try {
      await verifyRegistrationOtp({
        name: name.trim(),
        phone: phone.trim(),
        age: age.trim(),
        email: email.trim(),
        otp: code,
      })
      setIsSubmitting(false)
      setDemoNotice(`Account verified for ${name.trim()}! Redirecting...`)
      setTimeout(() => navigate(redirectTarget), 800)
    } catch (err) {
      setIsSubmitting(false)
      setErrors({
        otp: err instanceof Error ? err.message : 'Invalid verification code.',
      })
    }
  }

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...otpDigits]
    next[index] = digit
    setOtpDigits(next)
    if (errors.otp) setErrors((p) => ({ ...p, otp: undefined }))
    if (digit && index < 3) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    if (pasted.length === 4) {
      e.preventDefault()
      setOtpDigits(pasted.split(''))
      otpRefs.current[3]?.focus()
      if (errors.otp) setErrors((p) => ({ ...p, otp: undefined }))
    }
  }

  const handleResendOtp = async () => {
    if (resendTimer > 0) return
    await sendRegistrationOtp(email.trim())
    setResendTimer(30)
    setDemoNotice(`A fresh 4-digit code was sent to ${email.trim()}.`)
  }

  const handleSocialLogin = async (provider: OAuthProvider) => {
    setSocialLoading(provider)
    try {
      const result =
        provider === 'google'
          ? await signInWithGoogle()
          : await signInWithFacebook()
      setDemoNotice(
        `Signed in with ${provider === 'google' ? 'Google' : 'Facebook'} as ${result.session.name}. Redirecting...`
      )
      setTimeout(() => navigate(redirectTarget), 700)
    } finally {
      setSocialLoading(null)
    }
  }

  return (
    <div className="flex min-h-screen w-full bg-[#F7F7F3] text-[#1C2E24] selection:bg-[#E1EAE2] selection:text-[#223D2F]">
      {/* ————— LEFT HALF: LOGIN / 3-STEP REGISTRATION ————— */}
      <div className="flex w-full flex-col justify-between px-5 py-6 sm:px-10 lg:w-1/2 lg:px-14 xl:px-20">
        {/* Top Bar */}
        <header className="flex items-center justify-between">
          <Logo variant="dark" markSize={34} />
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#E5EAE6] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1C2E24] shadow-xs transition-colors hover:bg-[#F2F6F3]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>Home</span>
          </Link>
        </header>

        {/* Centered Auth Container */}
        <div className="mx-auto my-auto w-full max-w-[410px] py-6">
          {/* Segmented Mode Toggle */}
          <div className="grid grid-cols-2 rounded-full border border-[#E5EAE6] bg-white p-1 shadow-xs">
            {(['login', 'signup'] as const).map((tab) => {
              const active = mode === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => switchMode(tab)}
                  className={`rounded-full py-2 text-[13px] font-bold transition-all ${
                    active
                      ? 'bg-[#223D2F] text-white'
                      : 'text-[#4F5D55] hover:text-[#1C2E24]'
                  }`}
                >
                  {tab === 'login' ? 'Log In' : 'Sign Up'}
                </button>
              )
            })}
          </div>

          {/* Heading + Step Indicator */}
          <div className="mt-6">
            {mode === 'signup' && (
              <div className="mb-3 flex items-center gap-2">
                {([1, 2, 3] as const).map((step) => (
                  <div key={step} className="flex flex-1 items-center gap-1.5">
                    <div
                      className={`h-1.5 w-full rounded-full transition-colors ${
                        step <= signupStep ? 'bg-[#223D2F]' : 'bg-[#DCE5DD]'
                      }`}
                    />
                  </div>
                ))}
                <span className="ml-1 shrink-0 text-[11px] font-bold text-[#4F5D55]">
                  Step {signupStep}/3
                </span>
              </div>
            )}

            <h1 className="font-sans text-[1.8rem] font-extrabold tracking-[-0.025em] text-[#1C2E24]">
              {mode === 'login'
                ? 'Welcome back'
                : signupStep === 1
                  ? 'Create your account'
                  : signupStep === 2
                    ? 'Set your password'
                    : 'Verify your email'}
            </h1>
            <p className="mt-1 text-[13.5px] text-[#5C6A62]">
              {mode === 'login'
                ? 'Sign in to view saved stays, map pins, and directions.'
                : signupStep === 1
                  ? 'Tell us a little about yourself to get started.'
                  : signupStep === 2
                    ? 'Choose a secure password for your student account.'
                    : `Enter the 4-digit OTP sent to ${email || 'your email'}.`}
            </p>
          </div>

          {/* Success / Info Notice */}
          <AnimatePresence>
            {demoNotice && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#223D2F]/20 bg-[#E8F0EA] p-3 text-[12.5px] font-semibold text-[#223D2F]"
              >
                <Check size={16} className="mt-0.5 shrink-0" />
                <p className="leading-snug">{demoNotice}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FORM: LOGIN vs 3-STEP SIGNUP */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="login-email"
                    className="block text-[12px] font-bold text-[#34463C]"
                  >
                    Student Email
                  </label>
                  {!email.includes('@mru.edu.in') && (
                    <button
                      type="button"
                      onClick={autoFillCampusDomain}
                      className="text-[11.5px] font-semibold text-[#223D2F] hover:underline"
                    >
                      + @mru.edu.in
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                  />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                    }}
                    placeholder="student@mru.edu.in"
                    autoComplete="email"
                    className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-[14px] font-medium text-[#1C2E24] placeholder:text-[#8E9A93] transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#DCE5DD] focus:border-[#223D2F]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] font-semibold text-red-600">
                    <AlertCircle size={13} /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-[12px] font-bold text-[#34463C]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="text-[11.5px] font-semibold text-[#C4713B] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((p) => ({ ...p, password: undefined }))
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-11 text-[14px] font-medium text-[#1C2E24] placeholder:text-[#8E9A93] transition-colors focus:outline-none ${
                      errors.password
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#DCE5DD] focus:border-[#223D2F]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#7B8880] hover:text-[#1C2E24]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] font-semibold text-red-600">
                    <AlertCircle size={13} /> {errors.password}
                  </p>
                )}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 pt-0.5">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="size-4 rounded border-[#D5DDD7] accent-[#223D2F]"
                />
                <span className="text-[13px] font-medium text-[#5C6A62]">
                  Remember me on this device
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#223D2F] py-3 px-6 text-[14px] font-bold text-white shadow-sm transition-all hover:bg-[#192F24] active:scale-[0.98] disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Signing in...</span>
                  </span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupNext} noValidate className="mt-5">
              <AnimatePresence mode="wait">
                {signupStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3.5"
                  >
                    {/* Full Name */}
                    <div>
                      <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                        Full Name
                      </label>
                      <div className="relative">
                        <User
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                        />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                          }}
                          placeholder="e.g. Prashanth Poloju"
                          className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-[14px] font-medium focus:outline-none ${
                            errors.name ? 'border-red-500' : 'border-[#DCE5DD] focus:border-[#223D2F]'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] font-semibold text-red-600">
                          <AlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone & Age Row */}
                    <div className="grid grid-cols-[1fr_105px] gap-3">
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                          />
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value)
                              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }))
                            }}
                            placeholder="98765 43210"
                            className={`w-full rounded-xl border bg-white py-2.5 pl-9 pr-3 text-[14px] font-medium focus:outline-none ${
                              errors.phone ? 'border-red-500' : 'border-[#DCE5DD] focus:border-[#223D2F]'
                            }`}
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1 text-[11.5px] font-semibold text-red-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                          Age
                        </label>
                        <div className="relative">
                          <Calendar
                            size={15}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7B8880]"
                          />
                          <input
                            type="number"
                            min={16}
                            max={60}
                            value={age}
                            onChange={(e) => {
                              setAge(e.target.value)
                              if (errors.age) setErrors((p) => ({ ...p, age: undefined }))
                            }}
                            placeholder="20"
                            className={`w-full rounded-xl border bg-white py-2.5 pl-9 pr-2.5 text-[14px] font-medium focus:outline-none ${
                              errors.age ? 'border-red-500' : 'border-[#DCE5DD] focus:border-[#223D2F]'
                            }`}
                          />
                        </div>
                        {errors.age && (
                          <p className="mt-1 text-[11.5px] font-semibold text-red-600">
                            {errors.age}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email for OTP */}
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label className="block text-[12px] font-bold text-[#34463C]">
                          Registered Email (for OTP)
                        </label>
                        {!email.includes('@mru.edu.in') && (
                          <button
                            type="button"
                            onClick={autoFillCampusDomain}
                            className="text-[11px] font-semibold text-[#223D2F] hover:underline"
                          >
                            + @mru.edu.in
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <Mail
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                          }}
                          placeholder="student@mru.edu.in"
                          className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-[14px] font-medium focus:outline-none ${
                            errors.email ? 'border-red-500' : 'border-[#DCE5DD] focus:border-[#223D2F]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] font-semibold text-red-600">
                          <AlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#223D2F] py-3 px-6 text-[14px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98]"
                    >
                      <span>Continue</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </button>
                  </motion.div>
                )}

                {signupStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3.5"
                  >
                    <div>
                      <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                        Create Password
                      </label>
                      <div className="relative">
                        <Lock
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                        />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value)
                            if (errors.password) setErrors((p) => ({ ...p, password: undefined }))
                          }}
                          placeholder="Minimum 6 characters"
                          className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-11 text-[14px] font-medium focus:outline-none ${
                            errors.password ? 'border-red-500' : 'border-[#DCE5DD] focus:border-[#223D2F]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#7B8880]"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 text-[11.5px] font-semibold text-red-600">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8880]"
                        />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value)
                            if (errors.confirmPassword)
                              setErrors((p) => ({ ...p, confirmPassword: undefined }))
                          }}
                          placeholder="Re-enter your password"
                          className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-[14px] font-medium focus:outline-none ${
                            errors.confirmPassword
                              ? 'border-red-500'
                              : 'border-[#DCE5DD] focus:border-[#223D2F]'
                          }`}
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="mt-1 text-[11.5px] font-semibold text-red-600">
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="inline-flex cursor-pointer items-start gap-2 pt-0.5">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => {
                            setAgreeTerms(e.target.checked)
                            if (errors.terms) setErrors((p) => ({ ...p, terms: undefined }))
                          }}
                          className="mt-0.5 size-4 rounded border-[#D5DDD7] accent-[#223D2F]"
                        />
                        <span className="text-[12.5px] leading-snug text-[#5C6A62]">
                          I agree to the PGStay{' '}
                          <Link
                            to="/legal/terms"
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[#223D2F] underline underline-offset-2"
                          >
                            terms
                          </Link>{' '}
                          &amp;{' '}
                          <Link
                            to="/legal/privacy"
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[#223D2F] underline underline-offset-2"
                          >
                            privacy policy
                          </Link>
                          .
                        </span>
                      </label>
                      {errors.terms && (
                        <p className="mt-1 text-[11.5px] font-semibold text-red-600">
                          {errors.terms}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({})
                          setSignupStep(1)
                        }}
                        className="rounded-full border border-[#DCE5DD] bg-white px-4 py-3 text-[13px] font-bold text-[#1C2E24] hover:bg-[#F2F6F3]"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-[#223D2F] py-3 px-5 text-[13.5px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98] disabled:opacity-70"
                      >
                        <span>{isSubmitting ? 'Sending OTP...' : 'Send 4-Digit OTP'}</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {signupStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-center gap-3 pt-1">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          onPaste={handleOtpPaste}
                          aria-label={`OTP digit ${idx + 1}`}
                          className={`h-12 w-12 sm:h-14 sm:w-14 rounded-2xl border bg-white text-center text-xl font-extrabold text-[#1C2E24] shadow-xs transition-colors focus:outline-none ${
                            errors.otp
                              ? 'border-red-500'
                              : digit
                                ? 'border-[#223D2F] bg-[#F2F6F3]'
                                : 'border-[#DCE5DD] focus:border-[#223D2F]'
                          }`}
                        />
                      ))}
                    </div>

                    {errors.otp && (
                      <p className="text-center text-[12px] font-semibold text-red-600">
                        {errors.otp}
                      </p>
                    )}

                    <div className="text-center text-[12.5px] text-[#5C6A62]">
                      Didn&apos;t receive the code?{' '}
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={resendTimer > 0}
                        className="font-bold text-[#223D2F] hover:underline disabled:text-[#8E9A93] disabled:no-underline"
                      >
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({})
                          setSignupStep(2)
                        }}
                        className="rounded-full border border-[#DCE5DD] bg-white px-4 py-3 text-[13px] font-bold text-[#1C2E24] hover:bg-[#F2F6F3]"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-[#223D2F] py-3 px-5 text-[13.5px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98] disabled:opacity-70"
                      >
                        <span>{isSubmitting ? 'Verifying...' : 'Verify & Create'}</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          )}

          {/* Social Login Divider & Google / Facebook Buttons */}
          <div className="mt-6">
            <div className="relative flex items-center justify-center">
              <div className="h-px w-full bg-[#E5EAE6]" />
              <span className="bg-[#F7F7F3] px-3 text-[11.5px] font-semibold uppercase tracking-wider text-[#78867E]">
                or continue with
              </span>
              <div className="h-px w-full bg-[#E5EAE6]" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {/* Google Login */}
              <button
                type="button"
                onClick={() => handleSocialLogin('google')}
                disabled={socialLoading !== null}
                className="flex items-center justify-center gap-2.5 rounded-full border border-[#DCE5DD] bg-white py-2.5 px-4 text-[13px] font-bold text-[#1C2E24] shadow-2xs transition-all hover:border-[#223D2F]/35 hover:bg-[#FAFBF9] active:scale-[0.98] disabled:opacity-60"
              >
                <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>{socialLoading === 'google' ? 'Connecting...' : 'Google'}</span>
              </button>

              {/* Facebook Login */}
              <button
                type="button"
                onClick={() => handleSocialLogin('facebook')}
                disabled={socialLoading !== null}
                className="flex items-center justify-center gap-2.5 rounded-full border border-[#DCE5DD] bg-white py-2.5 px-4 text-[13px] font-bold text-[#1C2E24] shadow-2xs transition-all hover:border-[#223D2F]/35 hover:bg-[#FAFBF9] active:scale-[0.98] disabled:opacity-60"
              >
                <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#1877F2"
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z"
                  />
                </svg>
                <span>{socialLoading === 'facebook' ? 'Connecting...' : 'Facebook'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Trust Note */}
        <footer className="flex items-center justify-center gap-2 text-[12px] font-medium text-[#5C6A62]">
          <ShieldCheck size={15} className="text-[#223D2F]" />
          <span>Verified MRU campus stays · Zero brokerage</span>
        </footer>
      </div>

      {/* ————— RIGHT HALF: HOSTEL IMAGE CAROUSEL ————— */}
      <aside
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        className="relative hidden p-4 lg:flex lg:w-1/2"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-[#1E3529] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.image + slideIdx}
              src={currentSlide.image}
              alt={currentSlide.name}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.55 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1D15]/90 via-[#0E1D15]/20 to-[#0E1D15]/30" />

          <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-bold text-[#1C2E24] backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#223D2F]" />
            <span>Verified Campus Stays</span>
          </div>

          <div className="absolute right-7 top-7 flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + CAROUSEL_STAYS.length) % CAROUSEL_STAYS.length
                )
              }
              aria-label="Previous hostel"
              className="flex size-9 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % CAROUSEL_STAYS.length)}
              aria-label="Next hostel"
              className="flex size-9 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="absolute inset-x-7 bottom-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-semibold text-white/95 backdrop-blur-md">
                  {currentSlide.tag}
                </span>
                <h2 className="mt-3 text-[1.75rem] font-extrabold leading-tight text-white">
                  {currentSlide.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[13px] text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#A8C3B0]" />
                    {currentSlide.area} · {currentSlide.distance}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-white">
                    <Star size={14} className="fill-[#EAB308] text-[#EAB308]" />
                    {currentSlide.rating}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                  Starting from
                </p>
                <p className="text-[1.6rem] font-extrabold text-white">
                  {currentSlide.price}
                  <span className="text-[13px] font-medium text-white/75">/mo</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
              <div className="flex items-center gap-2">
                {CAROUSEL_STAYS.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`View ${s.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIdx ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/65'
                    }`}
                  />
                ))}
              </div>
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white hover:underline"
              >
                <span>Browse 50+ Stays</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </aside>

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
              className="relative z-10 w-full max-w-sm rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-[#F7F7F3] text-[#5C6A62] hover:text-[#1C2E24]"
              >
                <X size={16} />
              </button>

              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F]">
                <Info size={22} />
              </div>

              <h2 className="mt-4 text-lg font-extrabold text-[#1C2E24]">
                Password Reset
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5C6A62]">
                In this preview build, student accounts can sign in directly with their MRU email without resetting passwords.
              </p>

              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="mt-6 w-full rounded-full bg-[#223D2F] py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#192F24]"
              >
                Return to sign in
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
