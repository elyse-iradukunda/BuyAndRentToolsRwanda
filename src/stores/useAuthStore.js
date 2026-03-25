import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: (userData) => set({ user: userData, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateProfile: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      })),
      // Mock register
      register: (formData) => {
        const newUser = {
          id: `user_${Date.now()}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role || 'renter',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
          location: formData.location || 'Kigali',
          verified: false,
          rating: 0,
          totalRentals: 0,
          joinedAt: new Date().toISOString(),
          trustScore: 40,
        }
        set({ user: newUser, isAuthenticated: true })
        return newUser
      }
    }),
    { name: 'auth-storage' }
  )
)
