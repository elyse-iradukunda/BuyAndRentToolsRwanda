import { create } from 'zustand'

const MOCK_WORKERS = [
  {
    id: 'w1', name: 'Olivier Nshimiyimana', skill: 'Electrician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=olivier',
    dailyRate: 30000, location: 'Kigali, Gasabo', experience: 7,
    rating: 4.9, reviewCount: 58, verified: true, available: true,
    skills: ['Electrical Wiring', 'Solar Installation', 'Generator Repair'],
    bio: 'Licensed electrician with 7 years experience in residential and commercial electrical installations.',
    completedJobs: 142,
  },
  {
    id: 'w2', name: 'Diane Umugenga', skill: 'Photographer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=diane',
    dailyRate: 50000, location: 'Kigali, Nyarugenge', experience: 5,
    rating: 5.0, reviewCount: 89, verified: true, available: true,
    skills: ['Wedding Photography', 'Portrait', 'Event Coverage', 'Video'],
    bio: 'Award-winning photographer specializing in weddings and corporate events across Rwanda.',
    completedJobs: 203,
  },
  {
    id: 'w3', name: 'Samuel Nkurunziza', skill: 'Carpenter',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=samuel',
    dailyRate: 25000, location: 'Huye', experience: 10,
    rating: 4.7, reviewCount: 34, verified: true, available: false,
    skills: ['Furniture Making', 'Door & Window Frames', 'Interior Finishing'],
    bio: 'Master carpenter crafting quality furniture and woodwork for homes and offices.',
    completedJobs: 87,
  },
  {
    id: 'w4', name: 'Clarisse Mukamana', skill: 'Plumber',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=clarisse',
    dailyRate: 28000, location: 'Kigali, Kicukiro', experience: 6,
    rating: 4.8, reviewCount: 41, verified: true, available: true,
    skills: ['Pipe Installation', 'Leak Repair', 'Bathroom Fitting', 'Borehole'],
    bio: 'Professional plumber offering fast and reliable services for all plumbing needs.',
    completedJobs: 115,
  },
  {
    id: 'w5', name: 'Eric Hakizimana', skill: 'IT Technician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=eric',
    dailyRate: 35000, location: 'Kigali, Remera', experience: 4,
    rating: 4.6, reviewCount: 27, verified: false, available: true,
    skills: ['Network Setup', 'Computer Repair', 'CCTV Installation', 'Software'],
    bio: 'IT specialist for network setup, computer maintenance, and security systems.',
    completedJobs: 63,
  },
  {
    id: 'w6', name: 'Innocent Uwayo', skill: 'DJ',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=innocent',
    dailyRate: 70000, location: 'Kigali, Nyarugenge', experience: 8,
    rating: 4.9, reviewCount: 112, verified: true, available: true,
    skills: ['Wedding DJ', 'Club Performance', 'Sound Engineering', 'MC'],
    bio: 'Professional DJ with 8 years experience performing at weddings, clubs, and corporate events.',
    completedJobs: 298,
  },
]

export const useWorkersStore = create((set, get) => ({
  workers: MOCK_WORKERS,
  filteredWorkers: MOCK_WORKERS,
  selectedSkill: 'all',
  searchQuery: '',
  locationFilter: '',

  setSearch: (query) => {
    set({ searchQuery: query })
    get().applyFilters()
  },
  setSkill: (skill) => {
    set({ selectedSkill: skill })
    get().applyFilters()
  },
  setLocation: (loc) => {
    set({ locationFilter: loc })
    get().applyFilters()
  },
  applyFilters: () => {
    const { workers, searchQuery, selectedSkill, locationFilter } = get()
    let result = [...workers]
    if (selectedSkill !== 'all') result = result.filter(w => w.skill === selectedSkill)
    if (searchQuery) result = result.filter(w =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    if (locationFilter) result = result.filter(w => w.location.toLowerCase().includes(locationFilter.toLowerCase()))
    set({ filteredWorkers: result })
  },
  getWorkerById: (id) => get().workers.find(w => w.id === id),
}))
