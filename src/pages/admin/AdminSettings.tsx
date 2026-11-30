import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Settings as SettingsIcon,
  User,
  Sliders,
  Bell,
  Database,
  Download,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Info,
  Check,
  AlertTriangle,
} from 'lucide-react'
import { useAdminSettings } from '../../utils/adminSettings'
import { useStays, useReportsData } from '../../utils/staysStore'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

export default function AdminSettings() {
  const [settings, updateSettings, resetSettings] = useAdminSettings()
  const [stays, , , , , resetStays] = useStays()
  const { resetReports } = useReportsData()

  // Local form state
  const [adminName, setAdminName] = useState(settings.adminName)
  const [roleTitle, setRoleTitle] = useState(settings.roleTitle)
  const [contactEmail, setContactEmail] = useState(settings.contactEmail)
  const [compactView, setCompactView] = useState(settings.compactView)
  const [highContrastBadges, setHighContrastBadges] = useState(settings.highContrastBadges)
  const [autoOpenPreviews, setAutoOpenPreviews] = useState(settings.autoOpenPreviews)
  const [alertOnNewReports, setAlertOnNewReports] = useState(settings.alertOnNewReports)
  const [campusRadiusThresholdKm, setCampusRadiusThresholdKm] = useState(settings.campusRadiusThresholdKm)

  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false)

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    updateSettings({
      adminName: adminName.trim(),
      roleTitle: roleTitle.trim(),
      contactEmail: contactEmail.trim(),
    })
    setToastMessage('Administrator details updated and saved locally.')
    setTimeout(() => setToastMessage(null), 3500)
  }

  const handleTogglePreference = (key: keyof typeof settings, val: boolean | number) => {
    updateSettings({ [key]: val })
    if (key === 'compactView') setCompactView(val as boolean)
    if (key === 'highContrastBadges') setHighContrastBadges(val as boolean)
    if (key === 'autoOpenPreviews') setAutoOpenPreviews(val as boolean)
    if (key === 'alertOnNewReports') setAlertOnNewReports(val as boolean)
    if (key === 'campusRadiusThresholdKm') setCampusRadiusThresholdKm(val as number)

    setToastMessage('Preferences saved.')
    setTimeout(() => setToastMessage(null), 2500)
  }

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(stays, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute('href', dataStr)
    downloadAnchor.setAttribute('download', `yahin_stays_backup_${new Date().toISOString().slice(0, 10)}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    setToastMessage('Downloaded current stays directory as JSON.')
    setTimeout(() => setToastMessage(null), 3500)
  }

  const handleResetEntireState = () => {
    resetStays()
    resetReports()
    resetSettings()
    setAdminName('Campus Safety Liaison (K. Srinivas)')
    setRoleTitle('University Accommodation Desk')
    setContactEmail('accommodations-desk@mru.edu.in')
    setCompactView(false)
    setHighContrastBadges(false)
    setAutoOpenPreviews(true)
    setAlertOnNewReports(true)
    setCampusRadiusThresholdKm(2.5)
    setIsResetConfirmOpen(false)
    setToastMessage('Reset all demo state to campus seeds.')
    setTimeout(() => setToastMessage(null), 4000)
  }

  return (
    <div className="space-y-8 animate-fade-in font-['Manrope',sans-serif]">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold bg-[#284B3C] text-white shadow-xl border border-[#203D32] animate-bounce-subtle">
          <CheckCircle2 className="size-4 text-[#E8EFE8]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ————— 1. SETTINGS MASTHEAD ————— */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0EBE2] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 pointer-events-none opacity-20">
          <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#E8EFE8] text-[#284B3C]">
                <SettingsIcon className="size-3 text-[#284B3C]" />
                Console Preferences
              </span>
            </div>
            <h1 className="font-['Allerta_Stencil',sans-serif] text-2xl sm:text-3xl text-[#202722] tracking-tight">
              Settings & Workspace Preferences
            </h1>
            <p className="text-sm text-[#727A73] mt-1 max-w-2xl leading-relaxed">
              Configure administrator audit identities, interface density, and local demonstration data. Preferences are persisted in your local browser state.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="px-3 py-1 rounded-full bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-semibold text-[#727A73]">
              Frontend Workspace v1.1
            </span>
          </div>
        </div>

        {/* Security boundary notice */}
        <div className="mt-6 pt-4 border-t border-[#F0EBE2] flex items-center gap-2 text-xs text-[#727A73]">
          <Info className="size-4 text-[#284B3C] shrink-0" />
          <span>
            This frontend phase stores administrative choices in <code className="text-[#202722] font-semibold">localStorage</code>. Enterprise RBAC and LDAP authentication are scheduled for backend phase.
          </span>
        </div>
      </div>

      {/* ————— 2. SETTINGS SECTIONS ————— */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Admin Profile & Sign-off Details (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F0EBE2] shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0EBE2]">
              <User className="size-4 text-[#284B3C]" />
              <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                Administrator Audit Identity
              </h2>
            </div>

            <p className="text-xs text-[#727A73]">
              This title and name will be stamped onto your verification approvals and audit review logs.
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  Full Name / Audit Officer
                </label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  Department / Office Role
                </label>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  Official Communication Email
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20"
                  required
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#284B3C] hover:bg-[#203D32] text-white text-xs font-bold transition-all shadow-xs"
                >
                  Save Profile Identity
                </button>
              </div>
            </form>
          </div>

          {/* Operational Boundaries */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F0EBE2] shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0EBE2]">
              <ShieldCheck className="size-4 text-[#284B3C]" />
              <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                Campus Proximity Defaults
              </h2>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#202722] mb-1">
                  <span>MRU Walkable Distance Threshold</span>
                  <span className="text-[#284B3C] font-['Allerta_Stencil',sans-serif] text-sm">
                    {campusRadiusThresholdKm} km
                  </span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="5.0"
                  step="0.5"
                  value={campusRadiusThresholdKm}
                  onChange={(e) => handleTogglePreference('campusRadiusThresholdKm', parseFloat(e.target.value))}
                  className="w-full accent-[#284B3C] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#727A73] mt-1 font-semibold">
                  <span>1.0 km (Gate 1 only)</span>
                  <span>2.5 km (Standard Walk)</span>
                  <span>5.0 km (All Surajkund)</span>
                </div>
              </div>

              <p className="text-xs text-[#727A73] pt-1 leading-relaxed">
                Listings recorded with distance beyond this perimeter trigger an informational proximity banner in verification review.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Display Preferences & Data Management (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Interface Appearance & Toggles */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F0EBE2] shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0EBE2]">
              <Sliders className="size-4 text-[#284B3C]" />
              <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                Interface & Display
              </h2>
            </div>

            <div className="space-y-4">
              
              {/* Compact Review Rows */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#202722] block">
                    Compact Directory Rows
                  </span>
                  <span className="text-[11px] text-[#727A73]">
                    Display tighter vertical spacing in Property Management for faster scanning.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePreference('compactView', !compactView)}
                  className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
                    compactView ? 'bg-[#284B3C]' : 'bg-[#E8EFE8]'
                  }`}
                >
                  <span
                    className={`block size-4 rounded-full bg-white transition-transform ${
                      compactView ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* High Contrast Badges */}
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F0EBE2]">
                <div>
                  <span className="text-xs font-bold text-[#202722] block">
                    High-Contrast Verification Badges
                  </span>
                  <span className="text-[11px] text-[#727A73]">
                    Use solid dark borders on status indicators for accessibility compliance.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePreference('highContrastBadges', !highContrastBadges)}
                  className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
                    highContrastBadges ? 'bg-[#284B3C]' : 'bg-[#E8EFE8]'
                  }`}
                >
                  <span
                    className={`block size-4 rounded-full bg-white transition-transform ${
                      highContrastBadges ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Auto Open Student Previews */}
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F0EBE2]">
                <div>
                  <span className="text-xs font-bold text-[#202722] block">
                    Open Previews in New Tab
                  </span>
                  <span className="text-[11px] text-[#727A73]">
                    Keep admin session open while verifying student-facing listing pages.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePreference('autoOpenPreviews', !autoOpenPreviews)}
                  className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
                    autoOpenPreviews ? 'bg-[#284B3C]' : 'bg-[#E8EFE8]'
                  }`}
                >
                  <span
                    className={`block size-4 rounded-full bg-white transition-transform ${
                      autoOpenPreviews ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Real-time Alerts */}
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F0EBE2]">
                <div>
                  <span className="text-xs font-bold text-[#202722] block">
                    Grievance Queue Indicators
                  </span>
                  <span className="text-[11px] text-[#727A73]">
                    Highlight new student reports with high-priority coral notifications in the header.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePreference('alertOnNewReports', !alertOnNewReports)}
                  className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
                    alertOnNewReports ? 'bg-[#284B3C]' : 'bg-[#E8EFE8]'
                  }`}
                >
                  <span
                    className={`block size-4 rounded-full bg-white transition-transform ${
                      alertOnNewReports ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

          {/* Local Demonstration Utilities */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F0EBE2] shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F0EBE2]">
              <Database className="size-4 text-[#284B3C]" />
              <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                Data & Demonstration Utilities
              </h2>
            </div>

            <p className="text-xs text-[#727A73] leading-relaxed">
              Export the current accommodation database as standard JSON, or reset all demo modifications back to initial university campus seed data.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleExportData}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] hover:bg-[#F0EBE2] text-xs font-bold text-[#202722] transition-colors"
              >
                <Download className="size-3.5 text-[#284B3C]" />
                <span>Export Stays (JSON)</span>
              </button>

              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-xs font-bold text-red-700 transition-colors"
              >
                <RotateCcw className="size-3.5 text-red-600" />
                <span>Reset to Seed Data</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Confirmation Dialog for Reset */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202722]/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl border border-[#F0EBE2] shadow-2xl max-w-md w-full p-6 sm:p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="size-6" />
            </div>

            <div className="text-center">
              <h3 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                Reset Demonstration Data?
              </h3>
              <p className="text-xs text-[#727A73] mt-1.5 leading-relaxed">
                This will reset all modified property records, verification approvals, and student reports back to default MRU sample data. This cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#727A73] hover:bg-[#F7F7F3]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleResetEntireState}
                className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-xs transition-all"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

