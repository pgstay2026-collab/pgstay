import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  CheckCircle2,
  Edit3,
  Mail,
  Phone,
  GraduationCap,
  Sparkles,
  LogOut,
  RotateCcw,
  ArrowRight,
  Bookmark,
  Scale,
  MapPin,
  SlidersHorizontal,
  AlertCircle,
  X,
} from 'lucide-react'
import {
  useUserProfile,
  useStayPreferences,
  getInitials,
  type StayPreferences,
} from '../../utils/userProfile'
import { useSavedStays } from '../../utils/savedStays'
import { useComparedStays } from '../../utils/compareStays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

const AVATAR_PALETTES = [
  { name: 'Forest Green', bg: '#284B3C', text: '#F7F7F3' },
  { name: 'Terracotta', bg: '#C4713B', text: '#FFFFFF' },
  { name: 'Sage Green', bg: '#4A6B5B', text: '#FFFFFF' },
  { name: 'Deep Moss', bg: '#173627', text: '#E3ECE4' },
]

export default function ProfileView() {
  const navigate = useNavigate()
  const [profile, updateProfile, resetProfile] = useUserProfile()
  const [prefs, updatePreferences] = useStayPreferences()
  const [savedIds] = useSavedStays()
  const [comparedIds] = useComparedStays()

  // Editing state for Personal Details
  const [isEditing, setIsEditing] = useState(false)
  const [nameInput, setNameInput] = useState(profile.name)
  const [emailInput, setEmailInput] = useState(profile.email)
  const [phoneInput, setPhoneInput] = useState(profile.phone)
  const [selectedColor, setSelectedColor] = useState(profile.avatarColor)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle')

  // Feedback toast for preference updates
  const [prefSaveToast, setPrefSaveToast] = useState(false)

  // Sign out confirmation dialog
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState(false)

  const handleStartEditing = () => {
    setNameInput(profile.name)
    setEmailInput(profile.email)
    setPhoneInput(profile.phone)
    setSelectedColor(profile.avatarColor)
    setValidationError(null)
    setIsEditing(true)
  }

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault()

    if (!nameInput.trim()) {
      setValidationError('Please enter your full name')
      return
    }

    if (!emailInput.trim() || !emailInput.includes('@')) {
      setValidationError('Please enter a valid student email address')
      return
    }

    setValidationError(null)
    setSaveStatus('saving')

    setTimeout(() => {
      updateProfile({
        name: nameInput.trim(),
        email: emailInput.trim(),
        phone: phoneInput.trim(),
        avatarColor: selectedColor,
      })
      setSaveStatus('saved')
      setIsEditing(false)

      setTimeout(() => setSaveStatus('idle'), 2200)
    }, 250)
  }

  const handlePreferenceChange = (partial: Partial<StayPreferences>) => {
    updatePreferences(partial)
    setPrefSaveToast(true)
    setTimeout(() => setPrefSaveToast(false), 2000)
  }

  const handleSignOut = () => {
    setIsSignOutModalOpen(false)
    navigate('/login')
  }

  const initials = getInitials(profile.name)

  const budgetOptions: { id: StayPreferences['budgetRange']; label: string; sub: string; rangeText: string }[] = [
    { id: 'under-8k', label: 'Under ₹8k', sub: 'Budget Friendly', rangeText: 'Up to ₹8,000 / mo' },
    { id: '8k-12k', label: '₹8k – ₹12k', sub: 'Campus Average', rangeText: '₹8,000 to ₹12,000 / mo' },
    { id: '12k-plus', label: '₹12k+', sub: 'Premium & Solo', rangeText: '₹12,000+ / mo' },
    { id: 'flexible', label: 'Flexible', sub: 'All Stays', rangeText: 'Any Budget' },
  ]

  const roomOptions: { id: StayPreferences['roomArrangement']; label: string; description: string }[] = [
    { id: 'Single', label: 'Private Single', description: 'Personal room & study desk' },
    { id: '2-Sharing', label: '2-Sharing', description: 'Balanced space & affordability' },
    { id: '3-Sharing', label: '3-Sharing', description: 'Social & cost-effective' },
    { id: 'Any', label: 'Any Arrangement', description: 'Show all configurations' },
  ]

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly ambient watercolor wash in top corner */}
      <div className="absolute top-0 right-0 w-[520px] h-[340px] overflow-hidden pointer-events-none opacity-45 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-8 pb-24 lg:pt-12">
        {/* Floating toast notification for quick preference updates */}
        <AnimatePresence>
          {(saveStatus === 'saved' || prefSaveToast) && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              className="fixed top-24 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#284B3C] px-5 py-2.5 text-xs font-semibold text-[#F7F7F3] shadow-lg"
            >
              <Check className="size-3.5 text-[#A8C2B3]" strokeWidth={2.5} />
              <span>Preferences updated</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ————— ASYMMETRICAL MASTHEAD ————— */}
        <header className="mb-12 border-b border-[#F0EBE2] pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[11px] font-bold tracking-widest uppercase mb-3">
                <Sparkles className="size-3 text-[#284B3C]" />
                <span>Student Residency Dossier</span>
              </div>

              <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl lg:text-[2.85rem] tracking-tight text-[#202722] leading-[1.12]">
                Your Space,{' '}
                <span className="relative inline-block text-[#284B3C]">
                  Defined.
                  <BrushstrokeAccent
                    variant="underline"
                    color="coral"
                    className="absolute -bottom-2 left-0 w-full h-3.5"
                  />
                </span>
              </h1>

              <p className="mt-3 text-sm sm:text-base text-[#727A73] max-w-xl font-normal leading-relaxed">
                Personal details and housing criteria calibrated for your daily commute to MRU, Hyderabad.
              </p>
            </div>

            {/* Seamless Curated Shortcuts */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/saved"
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#F0EBE2] hover:border-[#284B3C]/30 transition-all text-xs font-semibold text-[#202722] shadow-[0_2px_8px_-4px_rgba(32,39,34,0.08)]"
              >
                <Bookmark className="size-3.5 text-[#284B3C] group-hover:scale-110 transition-transform" />
                <span>Shortlist</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[10px] font-bold">
                  {savedIds.length}
                </span>
              </Link>

              <Link
                to="/compare"
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#F0EBE2] hover:border-[#284B3C]/30 transition-all text-xs font-semibold text-[#202722] shadow-[0_2px_8px_-4px_rgba(32,39,34,0.08)]"
              >
                <Scale className="size-3.5 text-[#D97757] group-hover:scale-110 transition-transform" />
                <span>Compare</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#F0EBE2] text-[#202722] text-[10px] font-bold">
                  {comparedIds.length}
                </span>
              </Link>
            </div>
          </div>
        </header>

        {/* ————— ASYMMETRICAL EDITORIAL GRID ————— */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* ————— LEFT COLUMN: STUDENT IDENTITY & CONTEXT (4.5 / 12) ————— */}
          <aside className="lg:col-span-5 space-y-8">
            
            {/* Identity Showcase: Typographic, not a big white box */}
            <div className="relative">
              {/* Subtle stroke accent near the identity area */}
              <div className="absolute -top-6 -left-4 w-32 h-16 pointer-events-none opacity-30">
                <BrushstrokeAccent variant="swoosh" color="forest" className="w-full h-full" />
              </div>

              <div className="relative bg-white rounded-3xl p-7 border border-[#F0EBE2] shadow-[0_4px_24px_-10px_rgba(32,39,34,0.06)]">
                
                {/* Header Row: Avatar Token & Edit Toggle */}
                <div className="flex items-start justify-between mb-6">
                  <div className="relative">
                    <div
                      className="size-16 sm:size-18 rounded-2xl flex items-center justify-center text-xl font-bold font-['Allerta_Stencil',sans-serif] shadow-sm transition-colors"
                      style={{ backgroundColor: profile.avatarColor, color: '#F7F7F3' }}
                    >
                      {initials}
                    </div>
                  </div>

                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={handleStartEditing}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#284B3C] bg-[#E8EFE8] hover:bg-[#284B3C] hover:text-white transition-colors"
                    >
                      <Edit3 className="size-3" />
                      <span>Edit Info</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-[#727A73] bg-[#F0EBE2] hover:text-[#202722] transition-colors"
                    >
                      <X className="size-3" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>

                {/* View State: Crisp Typographic Hierarchy */}
                {!isEditing ? (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-[#202722]">
                        {profile.name}
                      </h2>
                      <div className="flex items-center gap-1.5 mt-1 text-xs font-semibold text-[#727A73]">
                        <GraduationCap className="size-3.5 text-[#284B3C]" />
                        <span>{profile.university}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#F0EBE2] space-y-3.5 text-xs">
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73]/80">
                          Student Email
                        </span>
                        <div className="mt-1 flex items-center gap-2 font-medium text-[#202722]">
                          <Mail className="size-3.5 text-[#284B3C] shrink-0" />
                          <span className="truncate">{profile.email}</span>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73]/80">
                          Contact Phone
                        </span>
                        <div className="mt-1 flex items-center gap-2 font-medium text-[#202722]">
                          <Phone className="size-3.5 text-[#284B3C] shrink-0" />
                          <span>{profile.phone}</span>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73]/80">
                          Student ID
                        </span>
                        <div className="mt-1 flex items-center gap-2 font-mono text-[11.5px] text-[#202722]">
                          <span className="px-2 py-0.5 rounded bg-[#F7F7F3] border border-[#F0EBE2]">
                            {profile.studentId}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Compact Inline Edit Form */
                  <form onSubmit={handleSaveDetails} className="space-y-4 pt-1">
                    {validationError && (
                      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">
                        <AlertCircle className="size-4 shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                        placeholder="e.g. Aarav Sharma"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Student Email
                      </label>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                        placeholder="name@mru.edu.in"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                        placeholder="+91 98000 00000"
                      />
                    </div>

                    {/* Avatar Accent Palette */}
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-2">
                        Profile Token Color
                      </span>
                      <div className="flex items-center gap-2">
                        {AVATAR_PALETTES.map((color) => (
                          <button
                            key={color.bg}
                            type="button"
                            onClick={() => setSelectedColor(color.bg)}
                            className={`size-6 rounded-full transition-transform ${
                              selectedColor === color.bg
                                ? 'scale-125 ring-2 ring-offset-2 ring-[#284B3C]'
                                : 'hover:scale-110'
                            }`}
                            style={{ backgroundColor: color.bg }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex gap-2">
                      <button
                        type="submit"
                        disabled={saveStatus === 'saving'}
                        className="flex-1 py-2 px-4 rounded-xl bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors disabled:opacity-50"
                      >
                        {saveStatus === 'saving' ? 'Saving...' : 'Save Profile'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Campus Context & Commute Anchor (Factual, no false verification claims) */}
            <div className="p-5 rounded-3xl bg-[#F0EBE2]/60 border border-[#F0EBE2] flex items-start gap-3.5">
              <div className="p-2 rounded-xl bg-white text-[#284B3C] shadow-xs shrink-0">
                <MapPin className="size-4 text-[#D97757]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#202722] block mb-0.5">
                  Local Campus Vicinity
                </span>
                <p className="text-[#727A73] leading-relaxed">
                  Configured for Manav Rachna University, Maisammaguda & Dulapally zones in Hyderabad.
                </p>
              </div>
            </div>

            {/* Account Utility Links */}
            <div className="pt-2 flex items-center justify-between text-xs text-[#727A73]">
              <button
                type="button"
                onClick={resetProfile}
                className="inline-flex items-center gap-1.5 hover:text-[#202722] transition-colors font-medium"
              >
                <RotateCcw className="size-3" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSignOutModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-red-600 hover:text-red-700 transition-colors font-medium"
              >
                <LogOut className="size-3" />
                <span>Sign Out</span>
              </button>
            </div>

          </aside>

          {/* ————— RIGHT COLUMN: STAY PREFERENCES & LIVING CRITERIA (7 / 12) ————— */}
          <main className="lg:col-span-7 space-y-6">
            
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#F0EBE2] shadow-[0_4px_24px_-10px_rgba(32,39,34,0.06)]">
              
              <div className="flex items-center justify-between pb-5 border-b border-[#F0EBE2]">
                <div>
                  <h2 className="text-xl font-bold text-[#202722] tracking-tight">
                    Stay Criteria
                  </h2>
                  <p className="text-xs text-[#727A73] mt-0.5">
                    Live parameters used to curate your accommodation feed and compare stays.
                  </p>
                </div>
                <SlidersHorizontal className="size-4 text-[#727A73]" />
              </div>

              <div className="space-y-8 pt-7">
                
                {/* 1. Room Arrangement: Tactile Segmented Selector */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#727A73]">
                      Room Arrangement
                    </label>
                    <span className="text-xs font-semibold text-[#284B3C]">
                      {roomOptions.find((r) => r.id === prefs.roomArrangement)?.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {roomOptions.map((opt) => {
                      const isSelected = prefs.roomArrangement === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handlePreferenceChange({ roomArrangement: opt.id })}
                          className={`p-3 rounded-2xl text-left transition-all border ${
                            isSelected
                              ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-sm'
                              : 'bg-[#F7F7F3] text-[#202722] border-transparent hover:border-[#F0EBE2] hover:bg-white'
                          }`}
                        >
                          <span className="block text-xs font-bold">{opt.label}</span>
                          <span
                            className={`block text-[10.5px] mt-0.5 leading-tight ${
                              isSelected ? 'text-[#F7F7F3]/75' : 'text-[#727A73]'
                            }`}
                          >
                            {opt.description}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 2. Target Monthly Budget: Refined Stepped Calibration */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#727A73]">
                      Monthly Target Budget
                    </label>
                    <span className="text-xs font-bold text-[#D97757] font-['Allerta_Stencil',sans-serif]">
                      {budgetOptions.find((b) => b.id === prefs.budgetRange)?.rangeText}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {budgetOptions.map((tier) => {
                      const isSelected = prefs.budgetRange === tier.id
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => handlePreferenceChange({ budgetRange: tier.id })}
                          className={`p-3 rounded-2xl text-left transition-all border ${
                            isSelected
                              ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-sm'
                              : 'bg-[#F7F7F3] text-[#202722] border-transparent hover:border-[#F0EBE2] hover:bg-white'
                          }`}
                        >
                          <span className="block text-xs font-bold">{tier.label}</span>
                          <span
                            className={`block text-[10.5px] mt-0.5 ${
                              isSelected ? 'text-[#F7F7F3]/75' : 'text-[#727A73]'
                            }`}
                          >
                            {tier.sub}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 3. Preferred Accommodation Type: Fluid Switch */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#727A73]">
                      Accommodation Format
                    </label>
                    <span className="text-xs font-semibold text-[#284B3C]">
                      {prefs.accommodationType === 'Any' ? 'Hostel or PG' : prefs.accommodationType}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {(['Hostel', 'PG', 'Any'] as const).map((type) => {
                      const isSelected = prefs.accommodationType === type
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handlePreferenceChange({ accommodationType: type })}
                          className={`py-2.5 px-3 rounded-2xl text-xs font-bold transition-all text-center border ${
                            isSelected
                              ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-sm'
                              : 'bg-[#F7F7F3] text-[#727A73] border-transparent hover:border-[#F0EBE2] hover:bg-white'
                          }`}
                        >
                          {type === 'Any' ? 'Either / Any' : type}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 4. Dining & Food Preference: Editorial Row */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#727A73]">
                      Mess & Meal Provision
                    </label>
                    <span className="text-xs font-semibold text-[#284B3C]">
                      {prefs.foodPreference}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { id: 'Vegetarian', label: 'Vegetarian Mess', sub: 'Pure veg meal plan' },
                      { id: 'Eggetarian / Non-Veg', label: 'Egg / Non-Vegetarian', sub: 'Egg or meat options available' },
                      { id: 'Self-cook / No Mess', label: 'Self Cook / Kitchen', sub: 'Prefers self cooking or tiffin' },
                      { id: 'Any', label: 'Any Dining Arrangement', sub: 'Open to all options' },
                    ].map((food) => {
                      const isSelected = prefs.foodPreference === food.id
                      return (
                        <button
                          key={food.id}
                          type="button"
                          onClick={() =>
                            handlePreferenceChange({
                              foodPreference: food.id as StayPreferences['foodPreference'],
                            })
                          }
                          className={`p-3 rounded-2xl text-left transition-all border ${
                            isSelected
                              ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-sm'
                              : 'bg-[#F7F7F3] text-[#202722] border-transparent hover:border-[#F0EBE2] hover:bg-white'
                          }`}
                        >
                          <span className="block text-xs font-bold">{food.label}</span>
                          <span
                            className={`block text-[10.5px] mt-0.5 ${
                              isSelected ? 'text-[#F7F7F3]/75' : 'text-[#727A73]'
                            }`}
                          >
                            {food.sub}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

              </div>

              {/* Seamless Action Callout to Explore */}
              <div className="mt-8 pt-6 border-t border-[#F0EBE2] flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-[#727A73]">
                  Matches automatically reflect in your search results
                </span>

                <Link
                  to="/explore"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#284B3C] text-[#F7F7F3] text-xs font-bold hover:bg-[#203D32] transition-colors shadow-sm"
                >
                  <span>Explore Matching Stays</span>
                  <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>

          </main>
        </div>
      </div>

      {/* ————— SIGN OUT CONFIRMATION MODAL ————— */}
      <AnimatePresence>
        {isSignOutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSignOutModalOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-[#F0EBE2] bg-white p-6 shadow-2xl text-center"
            >
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <LogOut className="size-5" />
              </div>

              <h3 className="mt-4 font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
                Sign out of YAHIN?
              </h3>
              <p className="mt-1.5 text-xs text-[#727A73] leading-relaxed">
                You will return to the student sign-in screen. Your preferences and saved stays remain securely stored on this browser.
              </p>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSignOutModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#F0EBE2] bg-white text-xs font-semibold text-[#202722] hover:bg-[#F7F7F3]"
                >
                  Stay Signed In
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-5 py-2 rounded-full bg-red-600 text-xs font-semibold text-white hover:bg-red-700 shadow-sm"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
