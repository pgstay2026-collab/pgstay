import React, { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Plus,
  Edit3,
  Eye,
  Trash2,
  Archive,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  SlidersHorizontal,
  Check,
  Building2,
  MapPin,
  Utensils,
  Wifi,
  Phone,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react'
import { useStays, type PropertyStatus } from '../../utils/staysStore'
import { useAdminSettings } from '../../utils/adminSettings'
import { type Stay, type StayType, type Gender, type RoomTier } from '../../data/stays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

export default function AdminProperties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [stays, addStay, updateStay, setStayStatus, deleteStay] = useStays()
  const [settings] = useAdminSettings()

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | PropertyStatus>('All')
  const [typeFilter, setTypeFilter] = useState<'All' | StayType>('All')

  // Feedback Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [propertyToDelete, setPropertyToDelete] = useState<Stay | null>(null)
  const [editingStayId, setEditingStayId] = useState<string | null>(null)
  const [activeFormTab, setActiveFormTab] = useState<'essentials' | 'pricing' | 'amenities' | 'contact'>('essentials')

  // Form Fields State
  const [formName, setFormName] = useState('')
  const [formType, setFormType] = useState<StayType>('Hostel')
  const [formGender, setFormGender] = useState<Gender>('Co-ed')
  const [formArea, setFormArea] = useState('')
  const [formDistance, setFormDistance] = useState(0.5)
  const [formPrice, setFormPrice] = useState(8500)
  const [formRoomOptions, setFormRoomOptions] = useState('Single · Double · Triple')
  const [formFood, setFormFood] = useState('3 meals included')
  const [formWifi, setFormWifi] = useState('300 Mbps dedicated')
  const [formBathroom, setFormBathroom] = useState('Attached')
  const [formLaundry, setFormLaundry] = useState('Twice a week')
  const [formImage, setFormImage] = useState('/images/stay-1.jpg')
  const [formDescription, setFormDescription] = useState('')
  const [formManagerName, setFormManagerName] = useState('Rajesh Sharma')
  const [formManagerPhone, setFormManagerPhone] = useState('+91 98000 00000')
  const [formManagerHours, setFormManagerHours] = useState('Mon – Sat: 9:00 AM – 7:30 PM')
  const [formStatus, setFormStatus] = useState<PropertyStatus>('Published')
  const [formValidationError, setFormValidationError] = useState<string | null>(null)

  // Check URL params to automatically trigger edit or new
  useEffect(() => {
    const editId = searchParams.get('edit')
    const action = searchParams.get('action')
    const filterStatus = searchParams.get('status') as PropertyStatus | null

    if (filterStatus) {
      setStatusFilter(filterStatus)
    }

    if (editId) {
      const stayToEdit = stays.find((s) => s.id === editId)
      if (stayToEdit) {
        openEditModal(stayToEdit)
      }
    } else if (action === 'new') {
      openCreateModal()
    }
  }, [searchParams, stays])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const openCreateModal = () => {
    setEditingStayId(null)
    setFormName('')
    setFormType('Hostel')
    setFormGender('Co-ed')
    setFormArea('Sector 43, MRU Campus')
    setFormDistance(0.5)
    setFormPrice(8500)
    setFormRoomOptions('Single · Double · Triple')
    setFormFood('3 meals included')
    setFormWifi('300 Mbps dedicated')
    setFormBathroom('Attached')
    setFormLaundry('Twice a week')
    setFormImage('/images/stay-1.jpg')
    setFormDescription('Contemporary student residence near MRU campus with hygienic meals and quiet study hours.')
    setFormManagerName('Sunil Varma')
    setFormManagerPhone('+91 98100 22000')
    setFormManagerHours('Mon – Sat: 9:00 AM – 7:00 PM')
    setFormStatus('Published')
    setFormValidationError(null)
    setActiveFormTab('essentials')
    setIsModalOpen(true)
  }

  const openEditModal = (stay: Stay) => {
    setEditingStayId(stay.id)
    setFormName(stay.name)
    setFormType(stay.type)
    setFormGender(stay.gender)
    setFormArea(stay.area)
    setFormDistance(stay.distance)
    setFormPrice(stay.price)
    setFormRoomOptions(stay.roomOptions)
    setFormFood(stay.food)
    setFormWifi(stay.wifi)
    setFormBathroom(stay.bathroom)
    setFormLaundry(stay.laundry)
    setFormImage(stay.image || '/images/stay-1.jpg')
    setFormDescription(stay.description || '')
    setFormManagerName(stay.manager?.name || 'On-Site Manager')
    setFormManagerPhone(stay.manager?.phone || '+91 98000 00000')
    setFormManagerHours(stay.manager?.hours || 'Mon – Sat: 9:00 AM – 7:00 PM')
    setFormStatus(stay.status || 'Published')
    setFormValidationError(null)
    setActiveFormTab('essentials')
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingStayId(null)
    setSearchParams({})
  }

  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formName.trim()) {
      setFormValidationError('Please enter a property name.')
      setActiveFormTab('essentials')
      return
    }

    if (!formArea.trim()) {
      setFormValidationError('Please specify the campus area or locality.')
      setActiveFormTab('essentials')
      return
    }

    if (formPrice <= 0) {
      setFormValidationError('Monthly rent must be greater than zero.')
      setActiveFormTab('pricing')
      return
    }

    setFormValidationError(null)

    if (editingStayId) {
      // Update existing
      updateStay(editingStayId, {
        name: formName.trim(),
        type: formType,
        gender: formGender,
        area: formArea.trim(),
        distance: Number(formDistance),
        price: Number(formPrice),
        roomOptions: formRoomOptions.trim(),
        food: formFood.trim(),
        wifi: formWifi.trim(),
        bathroom: formBathroom.trim(),
        laundry: formLaundry.trim(),
        image: formImage.trim(),
        description: formDescription.trim(),
        status: formStatus,
        manager: {
          name: formManagerName.trim(),
          phone: formManagerPhone.trim(),
          hours: formManagerHours.trim(),
        },
      })
      showToast(`Updated "${formName}" successfully.`)
    } else {
      // Create new
      const newId = formName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `stay-${Date.now()}`
      const newStay: Stay = {
        id: newId,
        name: formName.trim(),
        type: formType,
        gender: formGender,
        area: formArea.trim(),
        distance: Number(formDistance),
        price: Number(formPrice),
        rating: 4.8,
        reviews: 1,
        roomOptions: formRoomOptions.trim(),
        food: formFood.trim(),
        wifi: formWifi.trim(),
        bathroom: formBathroom.trim(),
        laundry: formLaundry.trim(),
        image: formImage.trim() || '/images/stay-1.jpg',
        gallery: [formImage.trim() || '/images/stay-1.jpg', '/images/stay-2.jpg'],
        verified: false,
        verificationStatus: 'Pending',
        verificationNotes: 'Newly drafted listing. Requires on-site verification audit before public campus listing.',
        description: formDescription.trim(),
        status: formStatus,
        roomTiers: [
          { id: 'single', name: 'Private Room', price: Number(formPrice) + 2500, type: 'Private Single', bath: formBathroom, available: true },
          { id: 'double', name: 'Double Sharing', price: Number(formPrice), type: '2 Students Sharing', bath: formBathroom, available: true },
        ],
        inclusions: [
          'Electricity and maintenance included',
          `${formWifi} Wi-Fi`,
          `${formFood}`,
          'Daily housekeeping',
        ],
        dining: {
          plan: formFood,
          schedule: 'Breakfast 7:30–9:30 AM · Dinner 8:00–10:00 PM',
          notes: 'Balanced student meal plan prepared daily.',
        },
        rules: [
          'Main gate entry curfew: 10:00 PM',
          'Quiet hours observed after 10:30 PM',
        ],
        commute: {
          walkMinutes: Math.round(Number(formDistance) * 12),
          cycleMinutes: Math.round(Number(formDistance) * 4),
          note: `Approx ${Math.round(Number(formDistance) * 12)} min walk to MRU Main Gate.`,
        },
        manager: {
          name: formManagerName.trim(),
          phone: formManagerPhone.trim(),
          hours: formManagerHours.trim(),
        },
      }
      addStay(newStay)
      showToast(`Created new listing "${formName}".`)
    }

    closeModal()
  }

  // Filtered Properties List
  const filteredProperties = useMemo(() => {
    return stays.filter((stay) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesName = stay.name.toLowerCase().includes(q)
        const matchesArea = stay.area.toLowerCase().includes(q)
        if (!matchesName && !matchesArea) return false
      }

      // Status Filter
      if (statusFilter !== 'All') {
        const stayStatus = stay.status || 'Published'
        if (stayStatus !== statusFilter) return false
      }

      // Type Filter
      if (typeFilter !== 'All' && stay.type !== typeFilter) {
        return false
      }

      return true
    })
  }, [stays, searchQuery, statusFilter, typeFilter])

  // Count by status
  const counts = useMemo(() => {
    return {
      all: stays.length,
      published: stays.filter((s) => (s.status || 'Published') === 'Published').length,
      pending: stays.filter((s) => s.status === 'Pending Review').length,
      draft: stays.filter((s) => s.status === 'Draft').length,
      archived: stays.filter((s) => s.status === 'Archived').length,
    }
  }, [stays])

  return (
    <div className="space-y-8">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#284B3C] text-white text-xs font-semibold shadow-lg"
          >
            <Check size={14} className="text-[#A8C2B3]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ————— HEADER & ACTIONS ————— */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0EBE2] pb-6">
        <div>
          <h1 className="font-['Allerta_Stencil',sans-serif] text-2xl sm:text-3xl text-[#202722] tracking-tight">
            Property Catalog
          </h1>
          <p className="text-xs text-[#727A73] mt-0.5">
            Manage directory listings, review host submissions, and control live status.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors shadow-xs self-start sm:self-auto"
        >
          <Plus size={14} />
          <span>Add New Property</span>
        </button>
      </div>

      {/* ————— SEARCH & STATUS FILTER STRIP ————— */}
      <div className="space-y-4">
        
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'All', label: 'All Listings', count: counts.all },
            { id: 'Published', label: 'Published', count: counts.published },
            { id: 'Pending Review', label: 'Pending Review', count: counts.pending },
            { id: 'Draft', label: 'Drafts', count: counts.draft },
            { id: 'Archived', label: 'Archived', count: counts.archived },
          ].map((tab) => {
            const isActive = statusFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as any)}
                className={`flex shrink-0 items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  isActive
                    ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-xs'
                    : 'bg-white text-[#727A73] border-[#F0EBE2] hover:border-[#284B3C]/30 hover:text-[#202722]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#F0EBE2] text-[#202722]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Search & Type Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#727A73]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by property name or campus area..."
              className="w-full pl-9 pr-8 py-2 rounded-full border border-[#F0EBE2] bg-white text-xs font-medium text-[#202722] placeholder:text-[#727A73]/60 focus:outline-none focus:border-[#284B3C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#727A73] hover:text-[#202722]"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#727A73]">Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="px-3 py-1.5 rounded-full border border-[#F0EBE2] bg-white text-xs font-bold text-[#202722] focus:outline-none focus:border-[#284B3C]"
            >
              <option value="All">All Types</option>
              <option value="Hostel">Hostel</option>
              <option value="PG">PG</option>
              <option value="Co-living">Co-living</option>
            </select>
          </div>
        </div>

      </div>

      {/* ————— PROPERTIES DIRECTORY LIST ————— */}
      <div className="space-y-3">
        {filteredProperties.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white border border-[#F0EBE2] text-center max-w-sm mx-auto">
            <Building2 size={24} className="mx-auto text-[#727A73] mb-2" />
            <h3 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
              No matching listings found
            </h3>
            <p className="text-xs text-[#727A73] mt-1">
              Try adjusting your search query or switching the status filter tab.
            </p>
          </div>
        ) : (
          filteredProperties.map((stay) => {
            const currentStatus = stay.status || 'Published'

            return (
              <div
                key={stay.id}
                className={`rounded-3xl bg-white border border-[#F0EBE2] shadow-xs hover:border-[#284B3C]/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  settings.compactView ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
                }`}
              >
                {/* Left: Thumbnail & Essential Meta */}
                <div className="flex items-start gap-4">
                  <div className="size-16 sm:size-20 rounded-2xl overflow-hidden bg-[#E8EFE8] shrink-0 border border-[#F0EBE2]">
                    <img
                      src={stay.image || '/images/stay-1.jpg'}
                      alt={stay.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          currentStatus === 'Published'
                            ? 'bg-[#E8EFE8] text-[#284B3C]'
                            : currentStatus === 'Pending Review'
                            ? 'bg-[#F0EBE2] text-[#D97757]'
                            : currentStatus === 'Archived'
                            ? 'bg-gray-100 text-gray-500'
                            : 'bg-[#F7F7F3] text-[#727A73]'
                        }`}
                      >
                        {currentStatus}
                      </span>

                      {stay.verified ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#284B3C] bg-[#E8EFE8] px-2 py-0.5 rounded-full">
                          <ShieldCheck size={11} />
                          Verified
                        </span>
                      ) : (
                        <Link
                          to="/admin/verification"
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#D97757] bg-[#F0EBE2] hover:bg-[#D97757] hover:text-white px-2 py-0.5 rounded-full transition-colors"
                          title="Open in Verification Workspace"
                        >
                          <ShieldAlert size={11} />
                          {stay.verificationStatus || 'Unverified'}
                        </Link>
                      )}

                      <span className="text-[11px] font-semibold text-[#727A73]">
                        {stay.type} • {stay.gender}
                      </span>
                    </div>

                    <h3 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722] mt-1 truncate">
                      {stay.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-[#727A73]">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} className="text-[#D97757]" />
                        <span>{stay.area} ({stay.distance} km)</span>
                      </span>
                      <span>•</span>
                      <span>{stay.roomOptions}</span>
                      <span>•</span>
                      <span className="font-bold text-[#202722]">
                        ₹{stay.price.toLocaleString('en-IN')}/mo
                      </span>
                    </div>

                    {stay.verificationNotes && (
                      <p className="text-[11px] text-[#727A73] mt-2 bg-[#F7F7F3] px-2.5 py-1 rounded-xl border border-[#F0EBE2] line-clamp-1">
                        <strong className="text-[#202722]">Audit note:</strong> {stay.verificationNotes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Operational Actions */}
                <div className="flex items-center gap-2 self-end md:self-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#F0EBE2]">
                  
                  {/* Status Quick Toggle */}
                  {currentStatus === 'Published' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setStayStatus(stay.id, 'Draft')
                        showToast(`Unpublished "${stay.name}". Moved to Drafts.`)
                      }}
                      className="px-3 py-1.5 rounded-full border border-[#F0EBE2] bg-white text-xs font-semibold text-[#727A73] hover:text-[#202722] transition-colors"
                      title="Unpublish listing"
                    >
                      Unpublish
                    </button>
                  ) : currentStatus === 'Archived' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setStayStatus(stay.id, 'Published')
                        showToast(`Restored and published "${stay.name}".`)
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors"
                    >
                      Restore Live
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setStayStatus(stay.id, 'Published')
                        showToast(`Published "${stay.name}" to student app.`)
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors"
                    >
                      Publish
                    </button>
                  )}

                  {/* Edit Button */}
                  <button
                    type="button"
                    onClick={() => openEditModal(stay)}
                    className="p-2 rounded-full border border-[#F0EBE2] bg-white text-[#202722] hover:border-[#284B3C]/40 transition-colors"
                    title="Edit Property"
                  >
                    <Edit3 size={14} />
                  </button>

                  {/* Student View Preview */}
                  <Link
                    to={`/property/${stay.id}`}
                    target={settings.autoOpenPreviews ? '_blank' : undefined}
                    rel="noreferrer"
                    className="p-2 rounded-full border border-[#F0EBE2] bg-white text-[#727A73] hover:text-[#202722] transition-colors"
                    title="Preview on student app"
                  >
                    <Eye size={14} />
                  </Link>

                  {/* Archive Toggle */}
                  {currentStatus !== 'Archived' && (
                    <button
                      type="button"
                      onClick={() => {
                        setStayStatus(stay.id, 'Archived')
                        showToast(`Archived "${stay.name}".`)
                      }}
                      className="p-2 rounded-full border border-[#F0EBE2] bg-white text-[#727A73] hover:text-amber-600 transition-colors"
                      title="Archive listing"
                    >
                      <Archive size={14} />
                    </button>
                  )}

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => setPropertyToDelete(stay)}
                    className="p-2 rounded-full border border-[#F0EBE2] bg-white text-[#727A73] hover:text-red-600 transition-colors"
                    title="Delete listing"
                  >
                    <Trash2 size={14} />
                  </button>

                </div>

              </div>
            )
          })
        )}
      </div>

      {/* ————— 4. THOUGHTFULLY ORGANIZED MULTI-TAB MODAL ————— */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F0EBE2] bg-white shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              
              {/* Modal Top Bar */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#F0EBE2]">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97757]">
                      {editingStayId ? 'Edit Directory Listing' : 'New Property Listing'}
                    </span>
                    <h2 className="font-['Allerta_Stencil',sans-serif] text-xl sm:text-2xl text-[#202722] mt-0.5">
                      {editingStayId ? formName || 'Edit Property' : 'Add Property'}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="size-8 rounded-full bg-[#F7F7F3] flex items-center justify-center text-[#727A73] hover:text-[#202722]"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Form Tabs (Organized in 4 concise steps) */}
                <div className="flex items-center gap-1 mt-4 p-1 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2]">
                  {[
                    { id: 'essentials', label: '1. Essentials & Locality' },
                    { id: 'pricing', label: '2. Pricing & Rooms' },
                    { id: 'amenities', label: '3. Meals & Amenities' },
                    { id: 'contact', label: '4. Caretaker & Status' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFormTab(tab.id as any)}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all text-center ${
                        activeFormTab === tab.id
                          ? 'bg-white text-[#284B3C] shadow-xs'
                          : 'text-[#727A73] hover:text-[#202722]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Validation Error Banner */}
                {formValidationError && (
                  <div className="mt-4 p-3 rounded-2xl bg-red-50 text-red-700 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{formValidationError}</span>
                  </div>
                )}
              </div>

              {/* Form Tab Contents */}
              <form onSubmit={handleSaveProperty} className="mt-6 space-y-4">
                
                {/* TAB 1: Essentials & Locality */}
                {activeFormTab === 'essentials' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Property Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Vidyut Co-Living"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Accommodation Type
                        </label>
                        <select
                          value={formType}
                          onChange={(e) => setFormType(e.target.value as StayType)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        >
                          <option value="Hostel">Hostel</option>
                          <option value="PG">PG</option>
                          <option value="Co-living">Co-living</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Gender Policy
                        </label>
                        <select
                          value={formGender}
                          onChange={(e) => setFormGender(e.target.value as Gender)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        >
                          <option value="Co-ed">Co-ed</option>
                          <option value="Boys">Boys Only</option>
                          <option value="Girls">Girls Only</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Locality / Campus Area *
                        </label>
                        <input
                          type="text"
                          required
                          value={formArea}
                          onChange={(e) => setFormArea(e.target.value)}
                          placeholder="e.g. Sector 43, Surajkund Road"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Distance from MRU Gate (km) *
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0.1"
                          required
                          value={formDistance}
                          onChange={(e) => setFormDistance(Number(e.target.value))}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Cover Image Path
                      </label>
                      <input
                        type="text"
                        value={formImage}
                        onChange={(e) => setFormImage(e.target.value)}
                        placeholder="/images/stay-1.jpg"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Property Description
                      </label>
                      <textarea
                        rows={3}
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        placeholder="Concise overview of living conditions, study areas, and campus transport..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: Pricing & Rooms */}
                {activeFormTab === 'pricing' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Starting Monthly Rent (₹) *
                      </label>
                      <input
                        type="number"
                        min="1000"
                        step="100"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Room Sharing Formats Available
                      </label>
                      <input
                        type="text"
                        value={formRoomOptions}
                        onChange={(e) => setFormRoomOptions(e.target.value)}
                        placeholder="Single · Double · Triple"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C] focus:bg-white"
                      />
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs text-[#727A73] space-y-1">
                      <span className="font-bold text-[#202722] block">Automated Tier Calibration</span>
                      <p>
                        Individual room tiers (Single private, 2-sharing, 3-sharing) will automatically compute from this base price and reflect in the student room configurator.
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 3: Meals & Amenities */}
                {activeFormTab === 'amenities' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Food & Mess Plan
                        </label>
                        <select
                          value={formFood}
                          onChange={(e) => setFormFood(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        >
                          <option value="3 meals included">3 meals included</option>
                          <option value="Breakfast + dinner">Breakfast + dinner</option>
                          <option value="Self-cook / Kitchen access">Self-cook / Kitchen access</option>
                          <option value="No mess included">No mess included</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Wi-Fi Speed
                        </label>
                        <input
                          type="text"
                          value={formWifi}
                          onChange={(e) => setFormWifi(e.target.value)}
                          placeholder="e.g. 500 Mbps dedicated"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Bathroom Setup
                        </label>
                        <select
                          value={formBathroom}
                          onChange={(e) => setFormBathroom(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        >
                          <option value="Attached">Attached Ensuite</option>
                          <option value="Common, 1 per 3 rooms">Common (1 per 3 rooms)</option>
                          <option value="Common, 1 per 4 rooms">Common (1 per 4 rooms)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Laundry Service
                        </label>
                        <input
                          type="text"
                          value={formLaundry}
                          onChange={(e) => setFormLaundry(e.target.value)}
                          placeholder="Twice a week"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: Caretaker & Status */}
                {activeFormTab === 'contact' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Caretaker / Host Name
                      </label>
                      <input
                        type="text"
                        value={formManagerName}
                        onChange={(e) => setFormManagerName(e.target.value)}
                        placeholder="e.g. Rajesh Mehra"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Caretaker Phone
                        </label>
                        <input
                          type="tel"
                          value={formManagerPhone}
                          onChange={(e) => setFormManagerPhone(e.target.value)}
                          placeholder="+91 98000 00000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                          Operating Hours
                        </label>
                        <input
                          type="text"
                          value={formManagerHours}
                          onChange={(e) => setFormManagerHours(e.target.value)}
                          placeholder="Mon – Sat: 9:00 AM – 7:30 PM"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Publication Status
                      </label>
                      <select
                        value={formStatus}
                        onChange={(e) => setFormStatus(e.target.value as PropertyStatus)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                      >
                        <option value="Published">Published (Live on Explore)</option>
                        <option value="Pending Review">Pending Review (Awaiting Campus Check)</option>
                        <option value="Draft">Draft (Internal Only)</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Modal Footer Controls */}
                <div className="pt-6 border-t border-[#F0EBE2] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-full border border-[#F0EBE2] text-xs font-semibold text-[#727A73] hover:text-[#202722]"
                  >
                    Cancel
                  </button>

                  <div className="flex items-center gap-2">
                    {activeFormTab !== 'essentials' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (activeFormTab === 'pricing') setActiveFormTab('essentials')
                          if (activeFormTab === 'amenities') setActiveFormTab('pricing')
                          if (activeFormTab === 'contact') setActiveFormTab('amenities')
                        }}
                        className="px-3.5 py-2 rounded-full border border-[#F0EBE2] text-xs font-semibold text-[#202722]"
                      >
                        Previous Step
                      </button>
                    )}

                    {activeFormTab !== 'contact' ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (activeFormTab === 'essentials') setActiveFormTab('pricing')
                          if (activeFormTab === 'pricing') setActiveFormTab('amenities')
                          if (activeFormTab === 'amenities') setActiveFormTab('contact')
                        }}
                        className="px-4 py-2 rounded-full bg-[#202722] text-white text-xs font-bold"
                      >
                        Next Step →
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors shadow-sm"
                      >
                        {editingStayId ? 'Save Changes' : 'Create Listing'}
                      </button>
                    )}
                  </div>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ————— 5. SLEEK DELETE CONFIRMATION DIALOG ————— */}
      <AnimatePresence>
        {propertyToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPropertyToDelete(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#F0EBE2] bg-white shadow-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="size-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                <Trash2 className="size-5 text-red-600" />
              </div>

              <div className="text-center">
                <h3 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                  Delete Property Listing?
                </h3>
                <p className="text-xs text-[#727A73] mt-1.5 leading-relaxed">
                  Are you sure you want to remove <strong>"{propertyToDelete.name}"</strong> from the directory? This will remove it from search and comparison views.
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPropertyToDelete(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#727A73] hover:bg-[#F7F7F3]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteStay(propertyToDelete.id)
                    showToast(`Deleted "${propertyToDelete.name}".`)
                    setPropertyToDelete(null)
                  }}
                  className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-xs transition-all"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}

