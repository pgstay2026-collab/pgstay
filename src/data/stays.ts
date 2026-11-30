export type StayType = 'Hostel' | 'PG' | 'Co-living'
export type Gender = 'Boys' | 'Girls' | 'Co-ed'

export interface RoomTier {
  id: string
  name: string
  price: number
  type: string
  bath: string
  available: boolean
}

export interface Stay {
  id: string
  name: string
  type: StayType
  gender: Gender
  price: number
  distance: number // km from MRU gate
  rating: number
  reviews: number
  roomOptions: string
  food: string
  wifi: string
  laundry: string
  bathroom: string
  image: string
  gallery: string[]
  area: string
  verified: boolean
  description: string
  roomTiers: RoomTier[]
  inclusions: string[]
  dining: {
    plan: string
    schedule: string
    notes: string
  }
  rules: string[]
  commute: {
    walkMinutes: number
    cycleMinutes: number
    note: string
  }
  coordinates?: {
    lat: number
    lng: number
  }
  status?: 'Published' | 'Pending Review' | 'Draft' | 'Archived'
  verificationStatus?: 'Pending' | 'Approved' | 'Needs Corrections' | 'Rejected'
  verificationNotes?: string
  lastReviewedAt?: string
  manager: {
    name: string
    phone: string
    hours: string
  }
}

export const STAYS: Stay[] = [
  {
    id: 'mru-international-hostel',
    name: 'MRU International Hostel',
    type: 'Hostel',
    gender: 'Co-ed',
    price: 10500,
    distance: 0.4,
    rating: 4.9,
    reviews: 486,
    roomOptions: 'Single · Double · Triple',
    food: '3 meals included',
    wifi: '500 Mbps dedicated',
    laundry: 'Twice a week',
    bathroom: 'Attached',
    image: '/images/stay-3.jpg',
    gallery: [
      '/images/stay-3.jpg',
      '/images/stay-1.jpg',
      '/images/stay-2.jpg',
      '/images/stay-4.jpg',
    ],
    area: 'Sector 43, MRU Campus',
    verified: true,
    description:
      'Purpose-built modern student residence located 400 metres from the Manav Rachna University main entrance. Features sunlit double-height study spaces, dedicated high-speed fiber internet, and balanced home-style dining crafted specifically for engineering and design students.',
    roomTiers: [
      { id: 'single', name: 'Private Single', price: 13500, type: 'Private Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Double Sharing', price: 10500, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
      { id: 'triple', name: 'Triple Sharing', price: 8500, type: '3 Students Sharing', bath: 'Attached Ensuite', available: true },
    ],
    inclusions: [
      '3 home-style meals daily (Breakfast, Lunch, Dinner)',
      'Dedicated 500 Mbps fiber Wi-Fi with backup line',
      'Attached ensuite bathroom with 24/7 hot water geyser',
      'Bi-weekly laundry pickup, wash & ironed delivery',
      'Daily housekeeping and waste management',
      '100% DG generator electricity backup',
    ],
    dining: {
      plan: '3 Fresh Meals Included Daily',
      schedule: 'Breakfast 7:30–9:30 AM · Lunch 12:30–2:30 PM · Dinner 8:00–10:00 PM',
      notes: 'Hygienic vegetarian dining hall with weekly rotational menu and egg option on Wednesdays & Sundays.',
    },
    rules: [
      'Campus curfew: Main gate closure at 10:00 PM on weekdays (10:30 PM weekends)',
      'Quiet study hours observed on floors from 10:30 PM onward',
      'Day visitors permitted in ground floor lounge until 7:30 PM',
      'Zero smoking, alcohol, or substance consumption on premises',
    ],
    commute: {
      walkMinutes: 5,
      cycleMinutes: 2,
      note: 'Direct paved sidewalk to MRU Gate 2; well-lit pathway with campus security patrols.',
    },
    status: 'Published',
    manager: {
      name: 'Rajesh Mehra',
      phone: '+91 98112 43019',
      hours: 'Mon – Sat: 9:00 AM – 7:30 PM',
    },
  },
  {
    id: 'vidyut-coliving',
    name: 'Vidyut Co-Living',
    type: 'Co-living',
    gender: 'Co-ed',
    price: 9800,
    distance: 0.6,
    rating: 4.8,
    reviews: 352,
    roomOptions: 'Single · Double',
    food: 'Breakfast + dinner',
    wifi: '300 Mbps dedicated',
    laundry: 'Weekly pickup',
    bathroom: 'Attached',
    image: '/images/stay-1.jpg',
    gallery: [
      '/images/stay-1.jpg',
      '/images/stay-4.jpg',
      '/images/stay-3.jpg',
      '/images/stay-5.jpg',
    ],
    area: 'Sector 43, Aravalli Hills',
    verified: true,
    description:
      'Contemporary student co-living concept nestled along the scenic Aravalli foothills, just 600m from campus. Built with open community lounges, collaborative project worktables, and sound-dampened private rooms.',
    roomTiers: [
      { id: 'single', name: 'Private Studio', price: 13000, type: 'Single Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Double Sharing', price: 9800, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
    ],
    inclusions: [
      'Breakfast and chef-prepared dinner included',
      '300 Mbps symmetrical fiber Wi-Fi',
      'Weekly professional laundry service',
      'Air conditioning and individual study work desk',
      'Full power backup with solar-hybrid support',
      'RFID biometric card access on room doors',
    ],
    dining: {
      plan: 'Breakfast & Dinner Included',
      schedule: 'Breakfast 7:45–9:30 AM · Dinner 8:00–10:15 PM',
      notes: 'Continental & Indian morning spread; wholesome multi-course dinners with packed lunch option available.',
    },
    rules: [
      'Gate curfew: 10:30 PM with smart biometric logging',
      'Collaborative co-working space open 24/7 with badge tap',
      'Overnight guests must be registered 24 hours prior with campus verification',
    ],
    commute: {
      walkMinutes: 7,
      cycleMinutes: 3,
      note: 'Located adjacent to Sector 43 market, directly across from MRU engineering block gate.',
    },
    status: 'Published',
    manager: {
      name: 'Sunita Rawat',
      phone: '+91 98710 88231',
      hours: 'Mon – Sun: 8:30 AM – 8:00 PM',
    },
  },
  {
    id: 'aravalli-boys-pg',
    name: 'Aravalli PG for Boys',
    type: 'PG',
    gender: 'Boys',
    price: 7500,
    distance: 0.9,
    rating: 4.6,
    reviews: 274,
    roomOptions: 'Double · Triple · Quad',
    food: '3 meals included',
    wifi: '200 Mbps shared',
    laundry: 'Twice a week',
    bathroom: 'Common, 1 per 4 rooms',
    image: '/images/stay-5.jpg',
    gallery: [
      '/images/stay-5.jpg',
      '/images/stay-2.jpg',
      '/images/stay-3.jpg',
    ],
    area: 'Surajkund Road',
    verified: true,
    description:
      'Reliable, budget-friendly student PG run by a trusted local host. Located along Surajkund Road with easy transport to campus, generous home-cooked meals, and a friendly, community-oriented atmosphere.',
    roomTiers: [
      { id: 'double', name: 'Double Sharing', price: 8900, type: '2 Students Sharing', bath: 'Common Bathroom', available: true },
      { id: 'triple', name: 'Triple Sharing', price: 7500, type: '3 Students Sharing', bath: 'Common Bathroom', available: true },
      { id: 'quad', name: 'Quad Sharing', price: 6200, type: '4 Students Sharing', bath: 'Common Bathroom', available: true },
    ],
    inclusions: [
      'All 3 meals (Breakfast, Lunch, and Dinner)',
      '200 Mbps shared Wi-Fi internet',
      'Twice-weekly machine laundry wash',
      'Reverse osmosis (RO) cold drinking water stations',
      'Daily bathroom sanitation & room sweeping',
    ],
    dining: {
      plan: '3 Home-Style Meals Daily',
      schedule: 'Breakfast 7:15–9:00 AM · Lunch 12:30–2:00 PM · Dinner 8:15–9:45 PM',
      notes: 'Authentic home-cooked North Indian meals with fresh rotis and lentils prepared twice daily.',
    },
    rules: [
      'Evening entry check-in: 10:00 PM',
      'Parents and guardians allowed to visit during daytime hours',
      'Quiet policy after 11:00 PM',
    ],
    commute: {
      walkMinutes: 11,
      cycleMinutes: 4,
      note: 'Auto rickshaws readily available outside the gate (₹10 shared ride to MRU main gate).',
    },
    status: 'Published',
    manager: {
      name: 'Harish Choudhary',
      phone: '+91 99105 12847',
      hours: 'Mon – Sat: 8:00 AM – 9:00 PM',
    },
  },
  {
    id: 'surajkund-residency',
    name: 'Surajkund Girls Residency',
    type: 'Hostel',
    gender: 'Girls',
    price: 8900,
    distance: 1.2,
    rating: 4.7,
    reviews: 318,
    roomOptions: 'Single · Double · Triple',
    food: '3 meals home-style',
    wifi: '300 Mbps dedicated',
    laundry: 'Thrice a week',
    bathroom: 'Attached',
    image: '/images/stay-2.jpg',
    gallery: [
      '/images/stay-2.jpg',
      '/images/stay-4.jpg',
      '/images/stay-1.jpg',
    ],
    area: 'Ansal Sushant City',
    verified: true,
    description:
      'Gated and secure girls residency situated in peaceful Ansal Sushant City. Emphasizes round-the-clock female warden supervision, biometric entrance security, spacious rooms with attached bathrooms, and wholesome vegetarian food.',
    roomTiers: [
      { id: 'single', name: 'Private Room', price: 12200, type: 'Private Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Double Sharing', price: 8900, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
      { id: 'triple', name: 'Triple Sharing', price: 7400, type: '3 Students Sharing', bath: 'Attached Ensuite', available: true },
    ],
    inclusions: [
      '3 hot nutritious meals prepared by in-house cook',
      'Attached ensuite washrooms in every room with geyser',
      '300 Mbps fiber internet with floor access points',
      '3 times per week laundry service',
      '24/7 security with female residential warden',
    ],
    dining: {
      plan: '3 Fresh Meals Included',
      schedule: 'Breakfast 7:30–9:15 AM · Lunch 1:00–2:30 PM · Dinner 8:00–9:45 PM',
      notes: 'Clean vegetarian menu with milk/tea in mornings and evening refreshments during exam weeks.',
    },
    rules: [
      'Security curfew: 9:30 PM (extension with parent SMS authorization for university projects)',
      'Biometric fingerprint check-in and parent notification app',
      'Female guests only permitted on residential floors',
    ],
    commute: {
      walkMinutes: 14,
      cycleMinutes: 5,
      note: 'Dedicated morning and afternoon shuttle van operates directly to MRU campus main gate.',
    },
    status: 'Published',
    manager: {
      name: 'Meenakshi Sharma',
      phone: '+91 98184 76210',
      hours: 'Mon – Sun: 8:00 AM – 8:30 PM',
    },
  },
  {
    id: 'the-study-nest',
    name: 'The Study Nest',
    type: 'Co-living',
    gender: 'Co-ed',
    price: 11500,
    distance: 1.5,
    rating: 4.9,
    reviews: 209,
    roomOptions: 'Single · Double',
    food: 'Breakfast + dinner',
    wifi: '500 Mbps dedicated',
    laundry: 'Weekly pickup',
    bathroom: 'Attached, ensuite',
    image: '/images/stay-4.jpg',
    gallery: [
      '/images/stay-4.jpg',
      '/images/stay-3.jpg',
      '/images/stay-1.jpg',
    ],
    area: 'Surajkund Road, Sector 62',
    verified: true,
    description:
      'A quiet, design-forward student sanctuary tailored for focused study and comfortable living. Features ergonomic Herman Miller style chairs, soundproofing between rooms, high-speed fiber internet, and premium ensuite bathrooms.',
    roomTiers: [
      { id: 'single', name: 'Deluxe Single', price: 14500, type: 'Single Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Executive Double', price: 11500, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
    ],
    inclusions: [
      'Gourmet breakfast and dinner with fresh ingredients',
      '500 Mbps high-throughput fiber internet',
      'Weekly dry-clean and steam ironed laundry service',
      'Attached ensuite bathroom with premium fittings',
      '24/7 central air conditioning and heating support',
    ],
    dining: {
      plan: 'Breakfast & Chef Dinner',
      schedule: 'Breakfast 7:30–10:00 AM · Dinner 8:00–10:30 PM',
      notes: 'Curated menu with nutritious grain bowls, fresh fruit bar, and custom dietary requests supported.',
    },
    rules: [
      'Self-regulated entry with personal keypad code',
      'Quiet study etiquette observed 24/7 in study pods',
      'Pre-approved visiting hours for project partners',
    ],
    commute: {
      walkMinutes: 18,
      cycleMinutes: 6,
      note: '5 minutes by university bus or shared auto; private bicycle rack with lock-up facility available.',
    },
    status: 'Published',
    manager: {
      name: 'Kunal Singhal',
      phone: '+91 98102 33490',
      hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
    },
  },
  {
    id: 'meera-niwas-pg',
    name: 'Meera Niwas PG',
    type: 'PG',
    gender: 'Girls',
    price: 6800,
    distance: 1.1,
    rating: 4.4,
    reviews: 187,
    roomOptions: 'Double · Triple',
    food: 'Breakfast + dinner',
    wifi: '150 Mbps shared',
    laundry: 'Weekly pickup',
    bathroom: 'Common, 1 per 3 rooms',
    image: '/images/stay-4.jpg',
    gallery: [
      '/images/stay-4.jpg',
      '/images/stay-2.jpg',
      '/images/stay-5.jpg',
    ],
    area: 'Sector 53, Aravalli Farms',
    verified: true,
    description:
      'A warm, homely PG environment for female students looking for peaceful surroundings and attentive care. Run by a retired professor family with fresh home cooking and a spacious green courtyard.',
    roomTiers: [
      { id: 'double', name: 'Double Room', price: 8200, type: '2 Students Sharing', bath: 'Common Bathroom', available: true },
      { id: 'triple', name: 'Triple Sharing', price: 6800, type: '3 Students Sharing', bath: 'Common Bathroom', available: true },
    ],
    inclusions: [
      'Warm breakfast and authentic dinner',
      '150 Mbps Wi-Fi internet',
      'Weekly clothes wash pickup',
      'Daily cleaning of rooms and common spaces',
      'RO drinking water dispenser on each floor',
    ],
    dining: {
      plan: 'Breakfast & Dinner Included',
      schedule: 'Breakfast 7:30–9:00 AM · Dinner 8:00–9:30 PM',
      notes: 'Pure vegetarian home cooking prepared in family kitchen; warm milk and snacks provided during exam season.',
    },
    rules: [
      'Check-in time: 9:30 PM',
      'Warm, family environment with zero noise tolerance late at night',
      'Parents welcome for tea during weekend visiting hours',
    ],
    commute: {
      walkMinutes: 13,
      cycleMinutes: 5,
      note: 'Scenic walking route through Sector 53 residential avenues to MRU Gate 3.',
    },
    status: 'Pending Review',
    manager: {
      name: 'Mrs. Anupama Gupta',
      phone: '+91 98118 94520',
      hours: 'Mon – Sun: 9:00 AM – 7:30 PM',
    },
  },
  {
    id: 'aravalli-heights-pg',
    name: 'Aravalli Heights PG',
    type: 'PG',
    gender: 'Boys',
    price: 6200,
    distance: 1.8,
    rating: 4.2,
    reviews: 141,
    roomOptions: 'Triple · Quad',
    food: '3 meals included',
    wifi: '150 Mbps shared',
    laundry: 'Twice a week',
    bathroom: 'Common, 1 per 5 rooms',
    image: '/images/stay-5.jpg',
    gallery: [
      '/images/stay-5.jpg',
      '/images/stay-3.jpg',
      '/images/stay-1.jpg',
    ],
    area: 'Surajkund Road, Sector 56',
    verified: true,
    description:
      'Economical student PG with spacious balconies overlooking Surajkund greens. Popular choice for students seeking straightforward, honest accommodation with all meals included at an affordable price.',
    roomTiers: [
      { id: 'triple', name: 'Triple Room', price: 7200, type: '3 Students Sharing', bath: 'Common Bathroom', available: true },
      { id: 'quad', name: 'Quad Sharing', price: 6200, type: '4 Students Sharing', bath: 'Common Bathroom', available: true },
    ],
    inclusions: [
      'All 3 meals (Breakfast, Lunch, Dinner)',
      '150 Mbps shared Wi-Fi',
      'Twice a week laundry wash',
      'RO drinking water',
      'Inverter power backup for lights & fans',
    ],
    dining: {
      plan: '3 Meals Included',
      schedule: 'Breakfast 7:30–9:00 AM · Lunch 1:00–2:30 PM · Dinner 8:30–10:00 PM',
      notes: 'North Indian home-cooked menu with weekend special dessert.',
    },
    rules: [
      'Evening entry: 10:30 PM',
      'Day visitors allowed until 8:00 PM in ground lounge',
      'Respectful community environment',
    ],
    commute: {
      walkMinutes: 22,
      cycleMinutes: 7,
      note: 'Frequent E-rickshaws available for ₹10 directly to MRU university gates.',
    },
    status: 'Published',
    manager: {
      name: 'Virender Bhati',
      phone: '+91 98731 44502',
      hours: 'Mon – Sat: 8:00 AM – 8:30 PM',
    },
  },
  {
    id: 'kiln-house-coliving',
    name: 'Kiln House Co-Living',
    type: 'Co-living',
    gender: 'Co-ed',
    price: 12800,
    distance: 2.1,
    rating: 4.5,
    reviews: 164,
    roomOptions: 'Single · Double · Studio',
    food: 'Breakfast + dinner',
    wifi: '500 Mbps dedicated',
    laundry: 'Thrice a week',
    bathroom: 'Attached, ensuite',
    image: '/images/stay-1.jpg',
    gallery: [
      '/images/stay-1.jpg',
      '/images/stay-4.jpg',
      '/images/stay-2.jpg',
      '/images/stay-3.jpg',
    ],
    area: 'Sector 70, Surajkund',
    verified: true,
    description:
      'Boutique student co-living with loft-style architecture, terracotta brick finishes, high ceilings, and a vibrant student community. Includes rooftop café, games lounge, private study booths, and gym access.',
    roomTiers: [
      { id: 'studio', name: 'Private Studio Loft', price: 16500, type: 'Studio Apartment', bath: 'Private Ensuite', available: true },
      { id: 'single', name: 'Premium Single', price: 14800, type: 'Private Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Double Sharing Loft', price: 12800, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
    ],
    inclusions: [
      'Breakfast and chef dinner buffet',
      'Dedicated 500 Mbps fiber line with mesh coverage',
      'Thrice weekly professional laundry and linen change',
      'Ensuite private bathroom with rainfall shower',
      '24/7 central air conditioning and power backup',
      'Fitness gym and rooftop community terrace access',
    ],
    dining: {
      plan: 'Breakfast & Chef Dinner Buffet',
      schedule: 'Breakfast 7:30–10:30 AM · Dinner 8:00–10:45 PM',
      notes: 'Varied multi-cuisine buffet featuring North, South Indian and continental healthy options.',
    },
    rules: [
      'Smart mobile keyless entry; self-managed timing',
      'Community quiet hours after 11:00 PM',
      'Rooftop café open until 11:30 PM for study sessions',
    ],
    commute: {
      walkMinutes: 25,
      cycleMinutes: 8,
      note: 'Scheduled complimentary morning and evening student shuttle van to MRU campus.',
    },
    status: 'Draft',
    manager: {
      name: 'Devika Nair',
      phone: '+91 99580 11983',
      hours: 'Mon – Sun: 9:00 AM – 8:00 PM',
    },
  },
]

// 44 additional realistic hostels, PGs, and co-living spaces around MRU Hyderabad (50 total)
const EXTRA_STAY_SEEDS: Array<{
  name: string
  type: StayType
  gender: Gender
  price: number
  distance: number
  rating: number
  reviews: number
  area: string
  food: string
  wifi: string
  image: string
  lat: number
  lng: number
}> = [
  { name: 'Sri Sai Premium Hostel', type: 'Hostel', gender: 'Boys', price: 7500, distance: 1.2, rating: 4.6, reviews: 1200, area: 'Maisammaguda, Near MRU', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5592, lng: 78.4514 },
  { name: 'Deccan Scholar Residency', type: 'Hostel', gender: 'Co-ed', price: 9200, distance: 0.5, rating: 4.8, reviews: 312, area: 'MRU Main Gate Road', food: '3 meals included', wifi: '500 Mbps dedicated', image: '/images/stay-3.jpg', lat: 17.5578, lng: 78.4498 },
  { name: 'Maisammaguda Nest PG', type: 'PG', gender: 'Girls', price: 7800, distance: 0.7, rating: 4.7, reviews: 248, area: 'Maisammaguda, Hyderabad', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5551, lng: 78.4469 },
  { name: 'Kompally Elite Co-Living', type: 'Co-living', gender: 'Co-ed', price: 11800, distance: 1.9, rating: 4.8, reviews: 194, area: 'Kompally Main Road', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5495, lng: 78.4621 },
  { name: 'Dulapally Green PG', type: 'PG', gender: 'Boys', price: 6900, distance: 1.1, rating: 4.4, reviews: 176, area: 'Dulapally Cross Road', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5608, lng: 78.4425 },
  { name: 'Nizam Heritage Hostel', type: 'Hostel', gender: 'Boys', price: 8400, distance: 0.8, rating: 4.6, reviews: 289, area: 'Maisammaguda Phase 2', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5584, lng: 78.4532 },
  { name: 'Lakshmi Venkateswara Girls PG', type: 'PG', gender: 'Girls', price: 7200, distance: 0.6, rating: 4.7, reviews: 342, area: 'Near MRU Gate 2', food: '3 meals included', wifi: '250 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5561, lng: 78.4508 },
  { name: 'Gundlapochampally Study Hub', type: 'Co-living', gender: 'Co-ed', price: 10900, distance: 1.5, rating: 4.7, reviews: 158, area: 'Gundlapochampally', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/stay-3.jpg', lat: 17.5642, lng: 78.4551 },
  { name: 'Banyan Tree Student Homes', type: 'PG', gender: 'Co-ed', price: 8800, distance: 0.9, rating: 4.5, reviews: 210, area: 'Maisammaguda Central', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5542, lng: 78.4519 },
  { name: 'Surya Executive Boys Hostel', type: 'Hostel', gender: 'Boys', price: 7100, distance: 1.3, rating: 4.3, reviews: 145, area: 'Dulapally, Hyderabad', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5621, lng: 78.4452 },
  { name: 'Ananya Comforts Girls Hostel', type: 'Hostel', gender: 'Girls', price: 8600, distance: 0.5, rating: 4.8, reviews: 378, area: 'MRU Campus Lane', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5572, lng: 78.4472 },
  { name: 'Pinecone Co-Living Studio', type: 'Co-living', gender: 'Co-ed', price: 13200, distance: 1.8, rating: 4.9, reviews: 267, area: 'Kompally Enclave', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5478, lng: 78.4594 },
  { name: 'Vignan Scholar PG', type: 'PG', gender: 'Boys', price: 6600, distance: 1.4, rating: 4.4, reviews: 132, area: 'Maisammaguda East', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5535, lng: 78.4562 },
  { name: 'Padmavathi Luxury Girls PG', type: 'PG', gender: 'Girls', price: 9100, distance: 0.8, rating: 4.7, reviews: 294, area: 'Near MRU Gate 1', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-3.jpg', lat: 17.5558, lng: 78.4488 },
  { name: 'Telangana Techies Hostel', type: 'Hostel', gender: 'Boys', price: 7900, distance: 1.0, rating: 4.5, reviews: 188, area: 'Maisammaguda Circle', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5598, lng: 78.4478 },
  { name: 'Oakridge Student Lofts', type: 'Co-living', gender: 'Co-ed', price: 12400, distance: 1.6, rating: 4.8, reviews: 221, area: 'Kompally Heights', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5508, lng: 78.4638 },
  { name: 'Sai Krupa Boys PG', type: 'PG', gender: 'Boys', price: 6400, distance: 1.7, rating: 4.2, reviews: 118, area: 'Bahadurpally Road', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5655, lng: 78.4412 },
  { name: 'Vasundhara Girls Residence', type: 'Hostel', gender: 'Girls', price: 8200, distance: 0.7, rating: 4.6, reviews: 256, area: 'Maisammaguda West', food: '3 meals included', wifi: '250 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5546, lng: 78.4448 },
  { name: 'Campus Edge Co-Living', type: 'Co-living', gender: 'Co-ed', price: 10400, distance: 0.4, rating: 4.8, reviews: 412, area: 'Opposite MRU Gate', food: '3 meals included', wifi: '500 Mbps dedicated', image: '/images/stay-3.jpg', lat: 17.5569, lng: 78.4491 },
  { name: 'Sri Balaji Executive Hostel', type: 'Hostel', gender: 'Boys', price: 7600, distance: 1.1, rating: 4.5, reviews: 205, area: 'Dulapally Main Road', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5615, lng: 78.4495 },
  { name: 'Meenakshi Serenity PG', type: 'PG', gender: 'Girls', price: 7900, distance: 0.9, rating: 4.6, reviews: 184, area: 'Maisammaguda South', food: '3 meals included', wifi: '250 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5528, lng: 78.4492 },
  { name: 'Alwal Scholars Inn', type: 'Hostel', gender: 'Co-ed', price: 9500, distance: 2.2, rating: 4.5, reviews: 162, area: 'Alwal Main Road', food: 'Breakfast + dinner', wifi: '300 Mbps fiber', image: '/images/stay-3.jpg', lat: 17.5432, lng: 78.4685 },
  { name: 'Pragathi Mens PG', type: 'PG', gender: 'Boys', price: 6800, distance: 1.2, rating: 4.3, reviews: 139, area: 'Maisammaguda', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5588, lng: 78.4441 },
  { name: 'Emerald Courtyard Hostel', type: 'Hostel', gender: 'Girls', price: 9300, distance: 0.6, rating: 4.8, reviews: 315, area: 'MRU Back Gate', food: '3 meals included', wifi: '350 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5579, lng: 78.4459 },
  { name: 'Medchal Road Co-Living', type: 'Co-living', gender: 'Co-ed', price: 11200, distance: 2.0, rating: 4.6, reviews: 148, area: 'Medchal Highway', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5515, lng: 78.4712 },
  { name: 'Raghavendra Student PG', type: 'PG', gender: 'Boys', price: 7300, distance: 0.9, rating: 4.5, reviews: 192, area: 'Maisammaguda Lane 4', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5549, lng: 78.4538 },
  { name: 'Lotus Bloom Girls PG', type: 'PG', gender: 'Girls', price: 8400, distance: 0.7, rating: 4.7, reviews: 263, area: 'Maisammaguda', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5564, lng: 78.4461 },
  { name: 'Horizon Youth Hostel', type: 'Hostel', gender: 'Co-ed', price: 9800, distance: 1.3, rating: 4.6, reviews: 234, area: 'Dulapally Enclave', food: '3 meals included', wifi: '400 Mbps fiber', image: '/images/stay-3.jpg', lat: 17.5631, lng: 78.4518 },
  { name: 'Kaveri Deluxe Boys Hostel', type: 'Hostel', gender: 'Boys', price: 7700, distance: 1.0, rating: 4.4, reviews: 171, area: 'Maisammaguda', food: '3 meals included', wifi: '250 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5595, lng: 78.4545 },
  { name: 'Ivy League Co-Living', type: 'Co-living', gender: 'Co-ed', price: 12900, distance: 1.7, rating: 4.9, reviews: 288, area: 'Kompally', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5465, lng: 78.4615 },
  { name: 'Srinivasa Comfort PG', type: 'PG', gender: 'Boys', price: 6500, distance: 1.5, rating: 4.3, reviews: 124, area: 'Gundlapochampally', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5651, lng: 78.4578 },
  { name: 'Niharika Womens Hostel', type: 'Hostel', gender: 'Girls', price: 8100, distance: 0.8, rating: 4.7, reviews: 298, area: 'Maisammaguda', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5538, lng: 78.4475 },
  { name: 'Zenith Campus Suites', type: 'Co-living', gender: 'Co-ed', price: 11500, distance: 1.1, rating: 4.7, reviews: 214, area: 'Near MRU Circle', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/stay-3.jpg', lat: 17.5582, lng: 78.4569 },
  { name: 'Annapurna Boys PG', type: 'PG', gender: 'Boys', price: 7000, distance: 1.3, rating: 4.4, reviews: 156, area: 'Dulapally', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5612, lng: 78.4408 },
  { name: 'Shanti Niketan Girls PG', type: 'PG', gender: 'Girls', price: 7600, distance: 0.9, rating: 4.6, reviews: 229, area: 'Maisammaguda', food: '3 meals included', wifi: '250 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5525, lng: 78.4511 },
  { name: 'Pinnacle Student Residency', type: 'Hostel', gender: 'Boys', price: 8900, distance: 0.5, rating: 4.7, reviews: 334, area: 'MRU Main Road', food: '3 meals included', wifi: '400 Mbps fiber', image: '/images/stay-3.jpg', lat: 17.5575, lng: 78.4512 },
  { name: 'Cedarwood Co-Living', type: 'Co-living', gender: 'Co-ed', price: 12100, distance: 1.8, rating: 4.8, reviews: 186, area: 'Kompally Phase 2', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5489, lng: 78.4562 },
  { name: 'Ganga Yamuna Boys Hostel', type: 'Hostel', gender: 'Boys', price: 6700, distance: 1.6, rating: 4.2, reviews: 109, area: 'Bahadurpally', food: '3 meals included', wifi: '150 Mbps fiber', image: '/images/stay-4.jpg', lat: 17.5662, lng: 78.4455 },
  { name: 'Aishwarya Luxury Girls PG', type: 'PG', gender: 'Girls', price: 9400, distance: 0.4, rating: 4.9, reviews: 405, area: 'MRU Gate 1', food: '3 meals included', wifi: '400 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5567, lng: 78.4479 },
  { name: 'MetroLink Student Hostel', type: 'Hostel', gender: 'Co-ed', price: 8700, distance: 1.4, rating: 4.5, reviews: 198, area: 'Dulapally Cross', food: '3 meals included', wifi: '300 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5624, lng: 78.4534 },
  { name: 'Tulsi Gardens PG', type: 'PG', gender: 'Girls', price: 7400, distance: 1.0, rating: 4.6, reviews: 217, area: 'Maisammaguda', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-2.jpg', lat: 17.5531, lng: 78.4458 },
  { name: 'Vertex Study Hive', type: 'Co-living', gender: 'Co-ed', price: 10800, distance: 1.2, rating: 4.7, reviews: 243, area: 'Maisammaguda North', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/stay-3.jpg', lat: 17.5603, lng: 78.4501 },
  { name: 'Sri Ganesh Mens Hostel', type: 'Hostel', gender: 'Boys', price: 7200, distance: 1.1, rating: 4.4, reviews: 165, area: 'Maisammaguda', food: '3 meals included', wifi: '200 Mbps fiber', image: '/images/stay-1.jpg', lat: 17.5554, lng: 78.4552 },
  { name: 'Maple Leaf Co-Living', type: 'Co-living', gender: 'Co-ed', price: 13500, distance: 2.0, rating: 4.8, reviews: 276, area: 'Kompally Boulevard', food: 'Breakfast + dinner', wifi: '500 Mbps dedicated', image: '/images/hero-building.jpg', lat: 17.5458, lng: 78.4648 },
]

const MANAGERS = [
  { name: 'Srinivas Rao', phone: '+91 98490 22104' },
  { name: 'Kavitha Reddy', phone: '+91 98661 44512' },
  { name: 'Harish Kumar', phone: '+91 97012 88340' },
  { name: 'Padma Lakshmi', phone: '+91 99482 31095' },
  { name: 'Naveen Chandra', phone: '+91 98854 76211' },
  { name: 'Deepthi Sharma', phone: '+91 91770 55428' },
]

const GALLERY_POOL = [
  '/images/stay-1.jpg',
  '/images/stay-2.jpg',
  '/images/stay-3.jpg',
  '/images/stay-4.jpg',
  '/images/hero-building.jpg',
]

EXTRA_STAY_SEEDS.forEach((seed, idx) => {
  const id = seed.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const manager = MANAGERS[idx % MANAGERS.length]
  const walkMinutes = Math.max(4, Math.round(seed.distance * 12))
  const cycleMinutes = Math.max(2, Math.round(seed.distance * 4))
  const singlePrice = seed.price + 2800
  const triplePrice = Math.max(5500, seed.price - 1500)

  STAYS.push({
    id,
    name: seed.name,
    type: seed.type,
    gender: seed.gender,
    price: seed.price,
    distance: seed.distance,
    rating: seed.rating,
    reviews: seed.reviews,
    roomOptions: 'Single · Double · Triple',
    food: seed.food,
    wifi: seed.wifi,
    laundry: idx % 2 === 0 ? 'Twice a week' : 'Thrice a week',
    bathroom: idx % 3 === 0 ? 'Attached Ensuite' : 'Attached',
    image: seed.image,
    gallery: [
      seed.image,
      GALLERY_POOL[(idx + 1) % GALLERY_POOL.length],
      GALLERY_POOL[(idx + 2) % GALLERY_POOL.length],
      GALLERY_POOL[(idx + 3) % GALLERY_POOL.length],
    ],
    area: seed.area,
    verified: true,
    description: `${seed.name} is a student-focused ${seed.type.toLowerCase()} in ${seed.area}, just ${seed.distance} km from MRU campus. Designed for comfortable daily living with high-speed ${seed.wifi}, hygienic ${seed.food.toLowerCase()}, 24/7 power backup, and biometric security.`,
    roomTiers: [
      { id: 'single', name: 'Private Single', price: singlePrice, type: 'Private Room', bath: 'Attached Ensuite', available: true },
      { id: 'double', name: 'Double Sharing', price: seed.price, type: '2 Students Sharing', bath: 'Attached Ensuite', available: true },
      { id: 'triple', name: 'Triple Sharing', price: triplePrice, type: '3 Students Sharing', bath: 'Attached', available: true },
    ],
    inclusions: [
      `${seed.food} with hygienic dining hall`,
      `High-speed ${seed.wifi} across all floors`,
      '24/7 hot water, RO drinking water & power backup',
      'Biometric entry, CCTV surveillance & warden support',
      'Regular housekeeping and laundry service',
    ],
    dining: {
      plan: seed.food,
      schedule: 'Breakfast 7:30–9:30 AM · Lunch 12:30–2:30 PM · Dinner 8:00–10:00 PM',
      notes: 'Balanced South & North Indian homestyle menu with weekly specials.',
    },
    rules: [
      'Student ID required at check-in',
      'Quiet study hours from 10:30 PM to 6:30 AM',
      'Visitor entry logged at reception desk',
    ],
    commute: {
      walkMinutes,
      cycleMinutes,
      note: `${seed.distance} km from MRU main gate along well-lit campus approach road.`,
    },
    coordinates: { lat: seed.lat, lng: seed.lng },
    status: 'Published',
    manager: {
      name: manager.name,
      phone: manager.phone,
      hours: 'Mon – Sun: 9:00 AM – 8:00 PM',
    },
  })
})

export const MAX_COMPARE = 3
