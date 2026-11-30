import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BedDouble,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Home,
  IndianRupee,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Pencil,
  Settings,
  ShieldCheck,
  Star,
  User,
  Utensils,
  X,
} from 'lucide-react'
import Logo from '../../components/Logo'
import {
  useUserProfile,
  useStayPreferences,
  getInitials,
  type StayPreferences,
} from '../../utils/userProfile'
import { useSavedStays } from '../../utils/savedStays'
import { useStays } from '../../utils/staysStore'
import { clearAuthSession, useAuthSession } from '../../utils/authSession'

type SidebarTab =
  | 'profile'
  | 'saved'
  | 'bookings'
  | 'notifications'
  | 'settings'

const SIDEBAR_ITEMS: Array<{
  id: SidebarTab
  label: string
  icon: typeof User
}> = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'saved', label: 'Saved Properties', icon: Heart },
  { id: 'bookings', label: 'My Bookings', icon: Calendar },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const BUDGET_LABELS: Record<StayPreferences['budgetRange'], string> = {
  '3k-8k': '₹3,000 – ₹8,000 / month',
  'under-8k': 'Under ₹8,000 / month',
  '8k-12k': '₹8,000 – ₹12,000 / month',
  '12k-plus': 'Above ₹12,000 / month',
  flexible: 'Flexible',
}

const SAMPLE_BOOKINGS = [
  {
    id: 'bk-1',
    stayId: 'sri-sai-premium-hostel',
    stayName: 'Sri Sai Premium Hostel',
    area: 'Maisammaguda, Near MRU',
    visitDate: 'Tomorrow, 4:30 PM',
    roomType: 'Double Sharing (AC)',
    status: 'Confirmed',
    image: '/images/stay-1.jpg',
  },
  {
    id: 'bk-2',
    stayId: 'deccan-scholar-residency',
    stayName: 'Deccan Scholar Residency',
    area: 'MRU Main Gate Road',
    visitDate: 'Saturday, 11:00 AM',
    roomType: 'Private Single',
    status: 'Pending Owner Reply',
    image: '/images/stay-3.jpg',
  },
]

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Visit Confirmed — Sri Sai Premium Hostel',
    detail: 'Your campus visit slot for tomorrow at 4:30 PM has been confirmed.',
    time: '1 hour ago',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Price Drop Alert',
    detail: 'Deccan Scholar Residency reduced Double Sharing rent by ₹500/mo.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'n-3',
    title: 'MRU 2026–27 Verification Complete',
    detail: '340+ beds within 2 km of MRU are now verified for the new semester.',
    time: '3 days ago',
    unread: false,
  },
]

export default function ProfileView() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthSession()
  const [profile, updateProfile, resetProfile] = useUserProfile()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/profile', { replace: true })
    }
  }, [isAuthenticated, navigate])
  const [prefs, updatePreferences] = useStayPreferences()
  const [savedIds, toggleSave] = useSavedStays()
  const [stays] = useStays()

  const [activeTab, setActiveTab] = useState<SidebarTab>('profile')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false)

  // Modals
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [prefModalOpen, setPrefModalOpen] = useState(false)
  const [supportModalOpen, setSupportModalOpen] = useState(false)

  // Edit Profile form state
  const [nameInput, setNameInput] = useState(profile.name)
  const [emailInput, setEmailInput] = useState(profile.email)
  const [collegeInput, setCollegeInput] = useState(profile.university)
  const [locationInput, setLocationInput] = useState(
    profile.location || 'Hyderabad, Telangana'
  )

  // Notifications & Settings state
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [priceDrops, setPriceDrops] = useState(true)
  const [supportMsg, setSupportMsg] = useState('')
  const [supportSent, setSupportSent] = useState(false)

  const initials = getInitials(profile.name)
  const firstInitial = initials.charAt(0) || 'P'

  const savedStays = stays.filter((s) => savedIds.includes(s.id))
  const unreadCount = notifications.filter((n) => n.unread).length

  const openEditProfile = () => {
    setNameInput(profile.name)
    setEmailInput(profile.email)
    setCollegeInput(profile.university)
    setLocationInput(profile.location || 'Hyderabad, Telangana')
    setEditModalOpen(true)
  }

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault()
    if (!nameInput.trim() || !emailInput.trim()) return
    updateProfile({
      name: nameInput.trim(),
      email: emailInput.trim(),
      university: collegeInput.trim() || 'Malla Reddy University (MRU)',
      location: locationInput.trim() || 'Hyderabad, Telangana',
    })
    setEditModalOpen(false)
  }

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!supportMsg.trim()) return
    setSupportSent(true)
    setTimeout(() => {
      setSupportSent(false)
      setSupportMsg('')
      setSupportModalOpen(false)
    }, 1200)
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        {/* Brand */}
        <div className="px-2 pb-6 pt-1">
          <Logo variant="dark" markSize={32} />
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5" aria-label="Profile navigation">
          {SIDEBAR_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id)
                  setMobileNavOpen(false)
                }}
                className={`relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-semibold transition-all ${
                  active
                    ? 'bg-[#E8EFE9] font-bold text-[#1C2E24]'
                    : 'text-[#4F5D55] hover:bg-[#EFEFE9] hover:text-[#1C2E24]'
                }`}
              >
                {active && (
                  <span className="absolute -left-5 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[#223D2F]" />
                )}
                <Icon
                  size={18}
                  strokeWidth={active ? 2.2 : 1.8}
                  className={active ? 'text-[#223D2F]' : 'text-[#5C6A62]'}
                />
                <span>{label}</span>
                {id === 'notifications' && unreadCount > 0 && (
                  <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-[#223D2F] text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Quick Site Navigation */}
        <div className="mt-5 border-t border-[#EAECE7] pt-4 space-y-1">
          <Link
            to="/"
            onClick={() => setMobileNavOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-semibold text-[#4F5D55] transition-colors hover:bg-[#EFEFE9] hover:text-[#1C2E24]"
          >
            <Home size={18} strokeWidth={1.8} className="text-[#5C6A62]" />
            <span>Home</span>
          </Link>
          <Link
            to="/explore"
            onClick={() => setMobileNavOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-semibold text-[#4F5D55] transition-colors hover:bg-[#EFEFE9] hover:text-[#1C2E24]"
          >
            <Compass size={18} strokeWidth={1.8} className="text-[#5C6A62]" />
            <span>Explore Stays</span>
          </Link>
        </div>
      </div>

      {/* Need Help Card */}
      <div className="mt-6 rounded-2xl border border-[#E5EAE6] bg-[#EEF3EE] p-4 text-center">
        {/* Minimal houses & trees illustration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 52"
          fill="none"
          className="mx-auto mb-2.5 h-12 w-32"
        >
          <path d="M10 46H130" stroke="#9DB2A3" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="34" y="24" width="22" height="22" rx="2" fill="#C7D6CB" />
          <path d="M31 25L45 14L59 25H31Z" fill="#7C9885" />
          <rect x="60" y="18" width="26" height="28" rx="2" fill="#DCE6DF" />
          <path d="M57 19L73 8L89 19H57Z" fill="#466854" />
          <rect x="69" y="34" width="8" height="12" rx="1" fill="#223D2F" />
          <circle cx="24" cy="34" r="7" fill="#8EAD97" />
          <rect x="23" y="39" width="2" height="7" fill="#5D7765" />
          <circle cx="104" cy="31" r="8" fill="#7A9B84" />
          <rect x="103" y="37" width="2" height="9" fill="#5D7765" />
        </svg>

        <h3 className="text-[14px] font-extrabold text-[#1C2E24]">Need Help?</h3>
        <p className="mt-0.5 text-[12px] leading-snug text-[#5C6A62]">
          Our support team is here for you.
        </p>
        <button
          type="button"
          onClick={() => setSupportModalOpen(true)}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#192F24]"
        >
          <span>Contact Us</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#F7F7F3] font-sans text-[#1C2E24]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-[250px] shrink-0 border-r border-[#EAECE7] bg-[#FBFBF9] lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 bg-black/35 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 h-full w-[260px] bg-[#FBFBF9] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className="absolute right-3 top-4 rounded-full p-1.5 text-[#5C6A62] hover:bg-[#EAECE7]"
              >
                <X size={18} />
              </button>
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between px-5 py-4 sm:px-8 lg:justify-end">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-full border border-[#E5EAE6] bg-white text-[#1C2E24]"
            >
              <Menu size={18} />
            </button>
            <Logo variant="dark" markSize={28} />
          </div>

          <div className="relative flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-full text-[#4F5D55] transition-colors hover:bg-[#EAECE7]"
            >
              <Bell size={20} strokeWidth={1.9} />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 size-2 rounded-full bg-[#223D2F] ring-2 ring-[#F7F7F3]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setAvatarMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full p-0.5 transition-colors hover:bg-[#EAECE7]"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-[#223D2F] text-[14px] font-bold text-white">
                {firstInitial}
              </span>
              <ChevronDown size={15} className="text-[#4F5D55]" />
            </button>

            {avatarMenuOpen && (
              <div className="absolute right-0 top-12 z-30 w-48 rounded-2xl border border-[#E5EAE6] bg-white p-1.5 shadow-xl">
                <Link
                  to="/explore"
                  onClick={() => setAvatarMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold text-[#1C2E24] hover:bg-[#F2F6F3]"
                >
                  Explore Stays
                </Link>
                <Link
                  to="/map"
                  onClick={() => setAvatarMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold text-[#1C2E24] hover:bg-[#F2F6F3]"
                >
                  Interactive Map
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setAvatarMenuOpen(false)
                    clearAuthSession()
                    navigate('/login')
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Body */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-14 sm:px-8">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* 1. Profile Hero Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-[#DFE7E0] bg-gradient-to-r from-[#E3ECE5] via-[#E9F0EA] to-[#DCE6DE] p-6 sm:p-8">
                {/* Right-side architectural skyline silhouette */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 150"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-auto opacity-30 sm:block"
                >
                  <path
                    d="M0 140C90 110 220 110 360 138V150H0V140Z"
                    fill="#9AB0A1"
                  />
                  <rect x="135" y="75" width="26" height="65" fill="#8EA696" />
                  <rect x="170" y="52" width="32" height="88" fill="#7B9684" />
                  <rect x="210" y="65" width="24" height="75" fill="#92AA9A" />
                  <rect x="242" y="42" width="34" height="98" fill="#708C79" />
                  <rect x="284" y="68" width="28" height="72" fill="#8BA493" />
                </svg>

                {/* Top-right tagline */}
                <div className="pointer-events-none absolute right-7 top-6 hidden -rotate-3 text-right sm:block">
                  <p className="text-[16px] font-bold italic leading-tight text-[#1C2E24]/85">
                    Stay Closer.
                    <br />
                    Dream Bigger.
                  </p>
                  <svg
                    viewBox="0 0 110 10"
                    fill="none"
                    className="ml-auto mt-1 h-2 w-24"
                  >
                    <path
                      d="M2 7C34 2 76 2 108 5"
                      stroke="#223D2F"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Avatar + User Info */}
                <div className="relative z-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <div className="relative">
                    <div
                      className="flex size-24 items-center justify-center rounded-full text-[2.25rem] font-bold text-white ring-4 ring-white shadow-md sm:size-28"
                      style={{ backgroundColor: profile.avatarColor || '#223D2F' }}
                    >
                      {firstInitial}
                    </div>
                    <button
                      type="button"
                      onClick={openEditProfile}
                      aria-label="Edit profile"
                      className="absolute bottom-0.5 right-0.5 flex size-8 items-center justify-center rounded-full border border-[#DCE5DD] bg-white text-[#1C2E24] shadow-sm transition-colors hover:bg-[#F2F6F3]"
                    >
                      <Pencil size={14} />
                    </button>
                  </div>

                  <div>
                    <h1 className="text-[1.65rem] font-extrabold tracking-tight text-[#1C2E24] sm:text-[1.9rem]">
                      {profile.name}
                    </h1>
                    <p className="mt-1 flex items-center gap-2 text-[14px] font-medium text-[#3F4F45]">
                      <Mail size={15} className="text-[#223D2F]" />
                      <span>{profile.email}</span>
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 text-[12px] font-semibold text-[#1C2E24] shadow-xs">
                      <GraduationCap size={14} className="text-[#223D2F]" />
                      <span>MRU Student</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Two-Column Cards: Personal Info & Preferences */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Personal Information Card */}
                <section className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_8px_30px_-18px_rgba(18,43,32,0.18)]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <User size={19} className="text-[#223D2F]" />
                      <h2 className="text-[16.5px] font-extrabold text-[#1C2E24]">
                        Personal Information
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={openEditProfile}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5DD] bg-[#FAFBF9] px-3.5 py-1.5 text-[12px] font-semibold text-[#1C2E24] transition-colors hover:bg-[#EEF3EE]"
                    >
                      <Pencil size={12} />
                      <span>Edit Profile</span>
                    </button>
                  </div>

                  <dl className="mt-6 space-y-4 text-[13.5px]">
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[140px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <User size={15} className="text-[#78867E]" />
                        <span>Full Name</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {profile.name}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[140px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <Mail size={15} className="text-[#78867E]" />
                        <span>Email Address</span>
                      </dt>
                      <dd className="truncate font-semibold text-[#1C2E24]">
                        {profile.email}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[140px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <GraduationCap size={15} className="text-[#78867E]" />
                        <span>College</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {profile.university}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[140px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <MapPin size={15} className="text-[#78867E]" />
                        <span>Location</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {profile.location || 'Hyderabad, Telangana'}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* Your Preferences Card */}
                <section className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_8px_30px_-18px_rgba(18,43,32,0.18)]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Star size={19} className="text-[#223D2F]" />
                      <h2 className="text-[16.5px] font-extrabold text-[#1C2E24]">
                        Your Preferences
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPrefModalOpen(true)}
                      className="text-[12px] font-semibold text-[#223D2F] hover:underline"
                    >
                      Customize
                    </button>
                  </div>

                  {/* Pill Toggle: Hostels | PGs | Both */}
                  <div className="mt-4 flex items-center gap-2">
                    {(
                      [
                        { label: 'Hostels', value: 'Hostel' },
                        { label: 'PGs', value: 'PG' },
                        { label: 'Both', value: 'Any' },
                      ] as const
                    ).map((opt) => {
                      const active = prefs.accommodationType === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            updatePreferences({ accommodationType: opt.value })
                          }
                          className={`rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                            active
                              ? 'bg-[#223D2F] text-white'
                              : 'bg-[#EEF3EE] text-[#3B4A41] hover:bg-[#E1EAE2]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>

                  <dl className="mt-5 space-y-4 text-[13.5px]">
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <IndianRupee size={15} className="text-[#78867E]" />
                        <span>Budget Range</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {BUDGET_LABELS[prefs.budgetRange]}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <BedDouble size={15} className="text-[#78867E]" />
                        <span>Preferred Sharing</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {prefs.roomArrangement}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-2">
                      <dt className="flex items-center gap-2.5 text-[#5C6A62]">
                        <Utensils size={15} className="text-[#78867E]" />
                        <span>Food Preference</span>
                      </dt>
                      <dd className="font-semibold text-[#1C2E24]">
                        {prefs.foodPreference}
                      </dd>
                    </div>
                  </dl>
                </section>
              </div>

              {/* 3. Recent Activity Card */}
              <section className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_8px_30px_-18px_rgba(18,43,32,0.18)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Clock size={18} className="text-[#223D2F]" />
                    <h2 className="text-[16.5px] font-extrabold text-[#1C2E24]">
                      Recent Activity
                    </h2>
                  </div>
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#4F5D55] transition-colors hover:text-[#223D2F]"
                  >
                    <span>View All</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <Link
                  to="/property/sri-sai-premium-hostel"
                  className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#EEF2EE] bg-[#FAFBF9] p-3 transition-all hover:border-[#DCE5DD] hover:bg-[#F3F7F4]"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src="/images/stay-1.jpg"
                      alt="Sri Sai Premium Hostel"
                      className="h-14 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-[14px] text-[#4F5D55]">
                        Viewed{' '}
                        <span className="font-bold text-[#1C2E24]">
                          Sri Sai Premium Hostel
                        </span>
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#78867E]">
                        2 hours ago • Hyderabad
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="shrink-0 text-[#5C6A62]" />
                </Link>
              </section>
            </div>
          )}

          {/* SAVED PROPERTIES TAB */}
          {activeTab === 'saved' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-extrabold text-[#1C2E24]">
                    Saved Properties
                  </h1>
                  <p className="mt-1 text-[14px] text-[#5C6A62]">
                    Shortlisted hostels & PGs around MRU campus.
                  </p>
                </div>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#192F24]"
                >
                  <span>Browse More</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {savedStays.length === 0 ? (
                <div className="rounded-3xl border border-[#E5EAE6] bg-white p-10 text-center">
                  <Heart size={30} className="mx-auto text-[#8B9890]" />
                  <h2 className="mt-3 text-lg font-bold text-[#1C2E24]">
                    No saved properties yet
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#5C6A62]">
                    Tap the heart icon on any hostel to save it here for quick comparison.
                  </p>
                  <Link
                    to="/explore"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-5 py-2.5 text-[13px] font-bold text-white"
                  >
                    Explore 50+ Stays
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {savedStays.map((stay) => (
                    <div
                      key={stay.id}
                      className="flex flex-col overflow-hidden rounded-3xl border border-[#E5EAE6] bg-white p-4 shadow-xs"
                    >
                      <div className="relative overflow-hidden rounded-2xl">
                        <img
                          src={stay.image}
                          alt={stay.name}
                          className="aspect-[16/9] w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => toggleSave(stay.id)}
                          aria-label="Remove from saved"
                          className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-[#c4713b] shadow-xs"
                        >
                          <Heart size={15} className="fill-current" />
                        </button>
                      </div>
                      <div className="mt-3.5 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-[15.5px] font-extrabold text-[#1C2E24]">
                            {stay.name}
                          </h3>
                          <p className="mt-0.5 text-[12.5px] text-[#5C6A62]">
                            {stay.distance} km • {stay.area}
                          </p>
                        </div>
                        <p className="text-[15px] font-extrabold text-[#1C2E24]">
                          ₹{stay.price.toLocaleString('en-IN')}
                          <span className="text-[11px] font-normal text-[#5C6A62]">/mo</span>
                        </p>
                      </div>
                      <Link
                        to={`/property/${stay.id}`}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EEF3EE] py-2 text-[12.5px] font-bold text-[#223D2F] transition-colors hover:bg-[#E1EAE2]"
                      >
                        <span>View Property</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MY BOOKINGS TAB */}
          {activeTab === 'bookings' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-extrabold text-[#1C2E24]">
                  My Bookings & Visits
                </h1>
                <p className="mt-1 text-[14px] text-[#5C6A62]">
                  Track your scheduled property visits and owner enquiries.
                </p>
              </div>

              <div className="space-y-4">
                {SAMPLE_BOOKINGS.map((bk) => (
                  <div
                    key={bk.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E5EAE6] bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={bk.image}
                        alt={bk.stayName}
                        className="h-16 w-22 shrink-0 rounded-2xl object-cover"
                      />
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            bk.status === 'Confirmed'
                              ? 'bg-[#E1EAE2] text-[#223D2F]'
                              : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {bk.status}
                        </span>
                        <h3 className="mt-1 text-[15.5px] font-extrabold text-[#1C2E24]">
                          {bk.stayName}
                        </h3>
                        <p className="text-[12.5px] text-[#5C6A62]">
                          {bk.roomType} · {bk.visitDate}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/property/${bk.stayId}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE5DD] px-4 py-2 text-[12.5px] font-bold text-[#1C2E24] hover:bg-[#EEF3EE]"
                    >
                      <span>View Details</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-extrabold text-[#1C2E24]">
                    Notifications
                  </h1>
                  <p className="mt-1 text-[14px] text-[#5C6A62]">
                    Updates on your enquiries, price drops, and verified stays.
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-[13px] font-bold text-[#223D2F] hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 transition-colors ${
                      item.unread
                        ? 'border-[#C9DBC9] bg-[#F1F6F2]'
                        : 'border-[#E5EAE6] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[14.5px] font-bold text-[#1C2E24]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#5C6A62]">
                          {item.detail}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11.5px] font-medium text-[#78867E]">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-extrabold text-[#1C2E24]">
                  Account Settings
                </h1>
                <p className="mt-1 text-[14px] text-[#5C6A62]">
                  Manage your notifications, privacy, and session preferences.
                </p>
              </div>

              <div className="space-y-4 rounded-3xl border border-[#E5EAE6] bg-white p-6">
                <div className="flex items-center justify-between border-b border-[#F0F2EE] pb-4">
                  <div>
                    <p className="text-[14.5px] font-bold text-[#1C2E24]">
                      Email Visit Confirmations
                    </p>
                    <p className="text-[12.5px] text-[#5C6A62]">
                      Receive instant updates when hostel owners confirm your visit.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEmailAlerts((v) => !v)}
                    className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
                      emailAlerts ? 'bg-[#223D2F]' : 'bg-[#D5DDD7]'
                    }`}
                  >
                    <span
                      className={`block size-5 rounded-full bg-white transition-transform ${
                        emailAlerts ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between border-b border-[#F0F2EE] pb-4">
                  <div>
                    <p className="text-[14.5px] font-bold text-[#1C2E24]">
                      Price Drop Alerts
                    </p>
                    <p className="text-[12.5px] text-[#5C6A62]">
                      Get notified when saved hostels update their monthly rent.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPriceDrops((v) => !v)}
                    className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
                      priceDrops ? 'bg-[#223D2F]' : 'bg-[#D5DDD7]'
                    }`}
                  >
                    <span
                      className={`block size-5 rounded-full bg-white transition-transform ${
                        priceDrops ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={resetProfile}
                    className="rounded-full border border-[#DCE5DD] px-4 py-2 text-[13px] font-semibold text-[#4F5D55] hover:bg-[#F2F6F3]"
                  >
                    Reset Profile Defaults
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearAuthSession()
                      navigate('/login', { replace: true })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-4 py-2 text-[13px] font-bold text-red-600 hover:bg-red-100"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* EDIT PROFILE MODAL */}
      <AnimatePresence>
        {editModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setEditModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onSubmit={handleSaveProfile}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#1C2E24]">
                  Edit Personal Information
                </h2>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="rounded-full p-1.5 text-[#5C6A62] hover:bg-[#F2F5F2]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5DD] px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5DD] px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                    College
                  </label>
                  <input
                    type="text"
                    value={collegeInput}
                    onChange={(e) => setCollegeInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5DD] px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#34463C]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE5DD] px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="rounded-full px-4 py-2 text-[13px] font-semibold text-[#5C6A62] hover:bg-[#F2F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#223D2F] px-5 py-2 text-[13px] font-bold text-white hover:bg-[#192F24]"
                >
                  Save Changes
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* PREFERENCES MODAL */}
      <AnimatePresence>
        {prefModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setPrefModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#1C2E24]">
                  Stay Preferences
                </h2>
                <button
                  type="button"
                  onClick={() => setPrefModalOpen(false)}
                  className="rounded-full p-1.5 text-[#5C6A62] hover:bg-[#F2F5F2]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[12px] font-bold text-[#34463C]">
                    Budget Range
                  </label>
                  <select
                    value={prefs.budgetRange}
                    onChange={(e) =>
                      updatePreferences({
                        budgetRange: e.target.value as StayPreferences['budgetRange'],
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE5DD] bg-white px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  >
                    <option value="3k-8k">₹3,000 – ₹8,000 / month</option>
                    <option value="8k-12k">₹8,000 – ₹12,000 / month</option>
                    <option value="12k-plus">Above ₹12,000 / month</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-bold text-[#34463C]">
                    Preferred Sharing
                  </label>
                  <select
                    value={prefs.roomArrangement}
                    onChange={(e) =>
                      updatePreferences({
                        roomArrangement: e.target
                          .value as StayPreferences['roomArrangement'],
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE5DD] bg-white px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  >
                    <option value="Any">Any</option>
                    <option value="Single">Single</option>
                    <option value="2-Sharing">2-Sharing</option>
                    <option value="3-Sharing">3-Sharing</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-bold text-[#34463C]">
                    Food Preference
                  </label>
                  <select
                    value={prefs.foodPreference}
                    onChange={(e) =>
                      updatePreferences({
                        foodPreference: e.target
                          .value as StayPreferences['foodPreference'],
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE5DD] bg-white px-3.5 py-2.5 text-[14px] focus:border-[#223D2F] focus:outline-none"
                  >
                    <option value="Veg / Non-Veg">Veg / Non-Veg</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Eggetarian / Non-Veg">Eggetarian / Non-Veg</option>
                    <option value="Self-cook / No Mess">Self-cook / No Mess</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPrefModalOpen(false)}
                className="mt-6 w-full rounded-full bg-[#223D2F] py-2.5 text-[13px] font-bold text-white hover:bg-[#192F24]"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUPPORT MODAL */}
      <AnimatePresence>
        {supportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setSupportModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onSubmit={handleSupportSubmit}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#223D2F]" />
                  <h2 className="text-lg font-extrabold text-[#1C2E24]">
                    Contact Support
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(false)}
                  className="rounded-full p-1.5 text-[#5C6A62] hover:bg-[#F2F5F2]"
                >
                  <X size={18} />
                </button>
              </div>

              {supportSent ? (
                <div className="my-6 flex items-center gap-3 rounded-2xl bg-[#E8F0EA] p-4 text-[13.5px] font-semibold text-[#223D2F]">
                  <Check size={18} />
                  <span>Message received! Our student support team will reply shortly.</span>
                </div>
              ) : (
                <>
                  <p className="mt-2 text-[13px] text-[#5C6A62]">
                    Need help with a hostel visit, pricing check, or account issue?
                  </p>
                  <textarea
                    rows={4}
                    value={supportMsg}
                    onChange={(e) => setSupportMsg(e.target.value)}
                    placeholder="Describe how we can help..."
                    className="mt-4 w-full rounded-2xl border border-[#DCE5DD] p-3.5 text-[13.5px] focus:border-[#223D2F] focus:outline-none"
                  />
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#78867E]">
                      <ShieldCheck size={14} className="text-[#223D2F]" />
                      Avg. reply under 2 hrs
                    </span>
                    <button
                      type="submit"
                      className="rounded-full bg-[#223D2F] px-5 py-2 text-[13px] font-bold text-white hover:bg-[#192F24]"
                    >
                      Send Message
                    </button>
                  </div>
                </>
              )}
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
