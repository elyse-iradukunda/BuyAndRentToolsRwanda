import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useBookingStore = create(
  persist(
    (set, get) => ({
      bookings: [],
      negotiations: [],

      createBooking: (bookingData) => {
        const booking = {
          id: `booking_${Date.now()}`,
          ...bookingData,
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
        set(state => ({ bookings: [booking, ...state.bookings] }))
        return booking
      },

      updateBookingStatus: (id, status) => {
        set(state => ({
          bookings: state.bookings.map(b => b.id === id ? { ...b, status } : b)
        }))
      },

      startNegotiation: (data) => {
        const neg = {
          id: `neg_${Date.now()}`,
          ...data,
          status: 'pending',
          history: [{ price: data.offeredPrice, from: data.renterId, at: new Date().toISOString(), message: data.message }],
          createdAt: new Date().toISOString(),
        }
        set(state => ({ negotiations: [neg, ...state.negotiations] }))
        return neg
      },

      counterOffer: (negId, price, from) => {
        set(state => ({
          negotiations: state.negotiations.map(n => {
            if (n.id !== negId) return n
            return {
              ...n,
              status: 'counter',
              offeredPrice: price,
              history: [...n.history, { price, from, at: new Date().toISOString() }]
            }
          })
        }))
      },

      acceptNegotiation: (negId) => {
        set(state => ({
          negotiations: state.negotiations.map(n =>
            n.id === negId ? { ...n, status: 'accepted' } : n
          )
        }))
      },

      getUserBookings: (userId) => get().bookings.filter(b => b.renterId === userId || b.ownerId === userId),
    }),
    { name: 'bookings-storage' }
  )
)
