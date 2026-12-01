import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  ArrowLeft,
  ArrowRight,
  Crosshair,
  List,
  MapPin,
  Star,
  X,
} from 'lucide-react'
import { useStays } from '../../utils/staysStore'
import type { Stay, StayType } from '../../data/stays'

const DEFAULT_CENTER: [number, number] = [17.5565, 78.4485] // MRU Campus, Hyderabad
const TYPE_FILTERS: Array<'All' | StayType> = ['All', 'Hostel', 'PG', 'Co-living']

function getStayCoords(stay: Stay, index: number): [number, number] {
  if (stay.coordinates) {
    return [stay.coordinates.lat, stay.coordinates.lng]
  }
  // Deterministic fallback around MRU Campus for seed items without coordinates
  const angle = (index * 137.5 * Math.PI) / 180
  const radius = 0.003 + (index % 5) * 0.0018
  return [
    DEFAULT_CENTER[0] + Math.sin(angle) * radius,
    DEFAULT_CENTER[1] + Math.cos(angle) * radius,
  ]
}

export default function MapView() {
  const navigate = useNavigate()
  const [stays] = useStays()
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersLayerRef = useRef<L.LayerGroup | null>(null)
  const userMarkerRef = useRef<L.CircleMarker | null>(null)

  const [typeFilter, setTypeFilter] = useState<'All' | StayType>('All')
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationLabel, setLocationLabel] = useState('MRU Campus, Hyderabad')

  const filteredStays = useMemo(() => {
    return stays.filter((s) => {
      const isPublished = !s.status || s.status === 'Published'
      const matchesType = typeFilter === 'All' || s.type === typeFilter
      return isPublished && matchesType
    })
  }, [stays, typeFilter])

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const map = L.map(mapContainerRef.current, {
      center: DEFAULT_CENTER,
      zoom: 15,
      zoomControl: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    const markersLayer = L.layerGroup().addTo(map)
    mapRef.current = map
    markersLayerRef.current = markersLayer

    // Request user's live location on load
    if ('geolocation' in navigator) {
      setLocating(true)
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords: [number, number] = [
            pos.coords.latitude,
            pos.coords.longitude,
          ]
          setUserLocation(coords)
          setLocationLabel('Your Live Location')
          setLocating(false)
        },
        () => {
          setUserLocation(DEFAULT_CENTER)
          setLocationLabel('MRU Campus, Hyderabad (Default)')
          setLocating(false)
        },
        { enableHighAccuracy: true, timeout: 6000 }
      )
    } else {
      setUserLocation(DEFAULT_CENTER)
    }

    return () => {
      map.remove()
      mapRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  // Render user location marker
  useEffect(() => {
    const map = mapRef.current
    if (!map || !userLocation) return

    if (userMarkerRef.current) {
      userMarkerRef.current.remove()
    }

    const marker = L.circleMarker(userLocation, {
      radius: 9,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2563eb',
      fillOpacity: 1,
    })
      .bindTooltip('You are here', { direction: 'top', offset: [0, -8] })
      .addTo(map)

    userMarkerRef.current = marker
  }, [userLocation])

  // Render hostel price-pill markers
  useEffect(() => {
    const layer = markersLayerRef.current
    if (!layer) return

    layer.clearLayers()

    filteredStays.forEach((stay, idx) => {
      const coords = getStayCoords(stay, idx)
      const isSelected = selectedStay?.id === stay.id
      const priceShort = `₹${(stay.price / 1000).toFixed(1).replace(/\.0$/, '')}k`

      const icon = L.divIcon({
        className: 'custom-pg-marker',
        html: `<button type="button" aria-label="${stay.name} - ${priceShort}" style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          width:58px;
          height:28px;
          border-radius:9999px;
          font-family:Manrope,sans-serif;
          font-size:12px;
          font-weight:800;
          white-space:nowrap;
          box-shadow:0 6px 18px rgba(18,43,32,0.28);
          border:2px solid ${isSelected ? '#ffffff' : '#1E3529'};
          background:${isSelected ? '#c4713b' : '#1E3529'};
          color:#ffffff;
          cursor:pointer;
        ">${priceShort}</button>`,
        iconSize: [58, 28],
        iconAnchor: [29, 14],
      })

      const marker = L.marker(coords, { icon })
      marker.on('click', () => {
        setSelectedStay(stay)
        mapRef.current?.panTo(coords, { animate: true })
      })
      marker.addTo(layer)
    })
  }, [filteredStays, selectedStay])

  const handleLocateMe = () => {
    if (!('geolocation' in navigator)) {
      mapRef.current?.setView(DEFAULT_CENTER, 15, { animate: true })
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords: [number, number] = [
          pos.coords.latitude,
          pos.coords.longitude,
        ]
        setUserLocation(coords)
        setLocationLabel('Your Live Location')
        mapRef.current?.setView(coords, 15, { animate: true })
        setLocating(false)
      },
      () => {
        setUserLocation(DEFAULT_CENTER)
        setLocationLabel('MRU Campus, Hyderabad')
        mapRef.current?.setView(DEFAULT_CENTER, 15, { animate: true })
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 6000 }
    )
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#E8EFE8] font-sans">
      {/* Full-screen Map Canvas */}
      <div ref={mapContainerRef} className="h-full w-full z-0" />

      {/* Top Floating Controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 p-3 sm:p-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          {/* Left: Back + Location Pill */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DD] bg-white/95 px-4 py-2.5 text-[13px] font-bold text-[#1C2E24] shadow-md backdrop-blur-md transition-colors hover:bg-[#F2F6F3]"
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </Link>

            <div className="hidden items-center gap-2 rounded-full border border-[#DCE5DD] bg-white/95 px-4 py-2.5 text-[12.5px] font-semibold text-[#223D2F] shadow-md backdrop-blur-md sm:inline-flex">
              <span className="size-2 rounded-full bg-blue-600" />
              <span>{locationLabel}</span>
              <span className="text-[#8B9890]">•</span>
              <span className="font-bold">{filteredStays.length} Stays</span>
            </div>
          </div>

          {/* Center/Right: Type Filters + Locate + List View */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-[#DCE5DD] bg-white/95 p-1 shadow-md backdrop-blur-md">
              {TYPE_FILTERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
                    typeFilter === t
                      ? 'bg-[#223D2F] text-white'
                      : 'text-[#4F5D55] hover:text-[#1C2E24]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleLocateMe}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5DD] bg-white/95 px-3.5 py-2.5 text-[12.5px] font-bold text-[#1C2E24] shadow-md backdrop-blur-md transition-colors hover:bg-[#F2F6F3]"
            >
              <Crosshair size={15} className={locating ? 'animate-spin text-blue-600' : 'text-[#223D2F]'} />
              <span className="hidden sm:inline">{locating ? 'Locating...' : 'My Location'}</span>
            </button>

            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-md transition-colors hover:bg-[#192F24]"
            >
              <List size={15} />
              <span>List View</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Selected Hostel Bottom Preview Card */}
      {selectedStay && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-20 px-4">
          <div
            onClick={() => navigate(`/property/${selectedStay.id}`)}
            className="pointer-events-auto relative mx-auto flex max-w-lg cursor-pointer items-center gap-4 rounded-3xl border border-[#DCE5DD] bg-white p-3.5 shadow-[0_20px_50px_-12px_rgba(18,43,32,0.3)] transition-transform hover:-translate-y-0.5"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedStay(null)
              }}
              aria-label="Close preview"
              className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full bg-[#F2F5F2] text-[#4F5D55] hover:text-[#1C2E24]"
            >
              <X size={14} />
            </button>

            <img
              src={selectedStay.image}
              alt={selectedStay.name}
              className="h-24 w-28 shrink-0 rounded-2xl object-cover"
            />

            <div className="min-w-0 flex-1 pr-6">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#223D2F]">
                <span>{selectedStay.type}</span>
                <span>•</span>
                <span>{selectedStay.gender}</span>
              </div>

              <h3 className="mt-0.5 truncate text-[16px] font-extrabold text-[#1C2E24]">
                {selectedStay.name}
              </h3>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-[12px] text-[#4F5D55]">
                <span className="inline-flex items-center gap-1 font-bold text-[#1C2E24]">
                  <Star size={13} className="fill-[#EAB308] text-[#EAB308]" />
                  {selectedStay.rating}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} className="text-[#223D2F]" />
                  {selectedStay.distance} km • {selectedStay.area}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <p className="text-[15px] font-extrabold text-[#1C2E24]">
                  ₹{selectedStay.price.toLocaleString('en-IN')}
                  <span className="text-[11px] font-medium text-[#5C6A62]">/mo</span>
                </p>

                <button
                  type="button"
                  onClick={() => navigate(`/property/${selectedStay.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-[#192F24]"
                >
                  <span>View Details</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
