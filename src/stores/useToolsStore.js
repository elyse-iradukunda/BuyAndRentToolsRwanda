import { create } from 'zustand'

const MOCK_TOOLS = [
  {
    id: 't1', title: 'Professional DSLR Camera Kit', category: 'Photography',
    price: 25000, priceUnit: 'day', location: 'Kigali, Nyarugenge',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80'],
    owner: { id: 'u1', name: 'Jean Baptiste', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jean', rating: 4.8, verified: true },
    rating: 4.8, reviewCount: 43, available: true, featured: true,
    description: 'Canon EOS 5D Mark IV with 24-70mm lens. Perfect for events, weddings, and photography sessions.',
    specs: { brand: 'Canon', model: '5D Mark IV', megapixels: '30.4MP', lensType: '24-70mm f/2.8' },
    tags: ['DSLR', 'Canon', 'Wedding', 'Events'],
    minRentalDays: 1, depositAmount: 150000,
  },
  {
    id: 't2', title: 'Concrete Mixer 350L', category: 'Construction',
    price: 45000, priceUnit: 'day', location: 'Kigali, Gasabo',
    images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80'],
    owner: { id: 'u2', name: 'Alice Uwimana', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice', rating: 4.6, verified: true },
    rating: 4.6, reviewCount: 29, available: true, featured: true,
    description: 'Heavy duty 350L concrete mixer for construction projects. Electric powered.',
    specs: { capacity: '350L', power: '1.5kW', weight: '95kg', type: 'Electric' },
    tags: ['Construction', 'Concrete', 'Heavy Equipment'],
    minRentalDays: 1, depositAmount: 200000,
  },
  {
    id: 't3', title: 'DJ Sound System 5000W', category: 'Events',
    price: 80000, priceUnit: 'day', location: 'Kigali, Kicukiro',
    images: ['https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80'],
    owner: { id: 'u3', name: 'Patrick Nzeyimana', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=patrick', rating: 5.0, verified: true },
    rating: 5.0, reviewCount: 67, available: true, featured: true,
    description: 'Professional DJ sound system with subwoofers, full sound mixing console included.',
    specs: { power: '5000W', speakers: '4x PA + 2x Sub', mixer: 'Yamaha MG16' },
    tags: ['DJ', 'Sound', 'Events', 'Party'],
    minRentalDays: 1, depositAmount: 300000,
  },
  {
    id: 't4', title: 'Agricultural Tractor John Deere', category: 'Agriculture',
    price: 120000, priceUnit: 'day', location: 'Musanze',
    images: ['https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80'],
    owner: { id: 'u4', name: 'Emmanuel Tuyishimire', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emman', rating: 4.9, verified: true },
    rating: 4.9, reviewCount: 18, available: true, featured: false,
    description: 'John Deere 5075E tractor for land preparation, plowing and harvesting.',
    specs: { brand: 'John Deere', model: '5075E', horsepower: '75HP', fuel: 'Diesel' },
    tags: ['Agriculture', 'Tractor', 'Farming'],
    minRentalDays: 3, depositAmount: 500000,
  },
  {
    id: 't5', title: 'Generator 10KVA Silent', category: 'Power Equipment',
    price: 35000, priceUnit: 'day', location: 'Kigali, Remera',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
    owner: { id: 'u5', name: 'Grace Mutoni', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=grace', rating: 4.7, verified: false },
    rating: 4.7, reviewCount: 34, available: true, featured: false,
    description: 'Silent diesel generator 10KVA suitable for offices, events, and construction.',
    specs: { capacity: '10KVA', type: 'Silent Diesel', runtime: '10hrs/tank', fuel: 'Diesel' },
    tags: ['Generator', 'Power', 'Events', 'Backup'],
    minRentalDays: 1, depositAmount: 100000,
  },
  {
    id: 't6', title: 'Professional Drone DJI Mavic 3', category: 'Photography',
    price: 40000, priceUnit: 'day', location: 'Kigali, Nyarugenge',
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80'],
    owner: { id: 'u1', name: 'Jean Baptiste', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jean', rating: 4.8, verified: true },
    rating: 4.8, reviewCount: 22, available: false, featured: false,
    description: 'DJI Mavic 3 Pro drone with 4K camera. Ideal for aerial photography and video.',
    specs: { brand: 'DJI', model: 'Mavic 3 Pro', camera: '4K/60fps', flightTime: '46min' },
    tags: ['Drone', 'Aerial', 'Photography'],
    minRentalDays: 1, depositAmount: 200000,
  },
  {
    id: 't7', title: 'Laptop Dell XPS 15 (2024)', category: 'Electronics',
    price: 15000, priceUnit: 'day', location: 'Kigali, Kimihurura',
    images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80'],
    owner: { id: 'u6', name: 'Sandra Ingabire', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sandra', rating: 4.5, verified: true },
    rating: 4.5, reviewCount: 15, available: true, featured: false,
    description: 'Dell XPS 15 with Intel Core i9, 32GB RAM, 1TB SSD. Perfect for conferences, creative work.',
    specs: { cpu: 'Intel i9-13900H', ram: '32GB', storage: '1TB SSD', display: '15.6" OLED' },
    tags: ['Laptop', 'Dell', 'Electronics', 'Business'],
    minRentalDays: 1, depositAmount: 80000,
  },
  {
    id: 't8', title: 'Excavator Mini CAT 308', category: 'Construction',
    price: 200000, priceUnit: 'day', location: 'Rubavu',
    images: ['https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80'],
    owner: { id: 'u7', name: 'Claude Habimana', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=claude', rating: 4.9, verified: true },
    rating: 4.9, reviewCount: 11, available: true, featured: false,
    description: 'CAT 308 mini excavator for foundation digging, landscaping, trenching.',
    specs: { brand: 'Caterpillar', model: '308 CR', weight: '8T', bucketCapacity: '0.25m3' },
    tags: ['Excavator', 'Construction', 'Heavy Equipment'],
    minRentalDays: 2, depositAmount: 1000000,
  },
]

const CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: '🔧' },
  { id: 'Construction', name: 'Construction', icon: '🏗️' },
  { id: 'Agriculture', name: 'Agriculture', icon: '🌾' },
  { id: 'Photography', name: 'Photography', icon: '📷' },
  { id: 'Events', name: 'Events', icon: '🎉' },
  { id: 'Power Equipment', name: 'Power Equipment', icon: '⚡' },
  { id: 'Electronics', name: 'Electronics', icon: '💻' },
  { id: 'Transportation', name: 'Transportation', icon: '🚛' },
  { id: 'Cleaning', name: 'Cleaning', icon: '🧹' },
]

export const useToolsStore = create((set, get) => ({
  tools: MOCK_TOOLS,
  categories: CATEGORIES,
  filteredTools: MOCK_TOOLS,
  selectedCategory: 'all',
  searchQuery: '',
  priceRange: [0, 250000],
  locationFilter: '',
  sortBy: 'featured',
  loading: false,

  setSearch: (query) => {
    set({ searchQuery: query })
    get().applyFilters()
  },
  setCategory: (cat) => {
    set({ selectedCategory: cat })
    get().applyFilters()
  },
  setPriceRange: (range) => {
    set({ priceRange: range })
    get().applyFilters()
  },
  setLocation: (loc) => {
    set({ locationFilter: loc })
    get().applyFilters()
  },
  setSortBy: (sort) => {
    set({ sortBy: sort })
    get().applyFilters()
  },
  applyFilters: () => {
    const { tools, searchQuery, selectedCategory, priceRange, locationFilter, sortBy } = get()
    let result = [...tools]
    if (selectedCategory !== 'all') result = result.filter(t => t.category === selectedCategory)
    if (searchQuery) result = result.filter(t =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    result = result.filter(t => t.price >= priceRange[0] && t.price <= priceRange[1])
    if (locationFilter) result = result.filter(t => t.location.toLowerCase().includes(locationFilter.toLowerCase()))
    if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating)
    else result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    set({ filteredTools: result })
  },

  getToolById: (id) => get().tools.find(t => t.id === id),

  addTool: (toolData) => {
    const newTool = { ...toolData, id: `t${Date.now()}`, rating: 0, reviewCount: 0, available: true }
    set(state => ({ tools: [newTool, ...state.tools], filteredTools: [newTool, ...state.filteredTools] }))
    return newTool
  },
}))
