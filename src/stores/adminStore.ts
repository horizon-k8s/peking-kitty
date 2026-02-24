import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Order, Reservation, Staff, Dish } from '../types'
import { initialDishes } from '../data/dishes'
import { initialOrders } from '../data/orders'
import { initialReservations } from '../data/reservations'
import { initialStaff } from '../data/staff'

interface AdminState {
  dishes: Dish[]
  orders: Order[]
  reservations: Reservation[]
  staff: Staff[]
  
  addDish: (dish: Dish) => void
  updateDish: (id: string, updates: Partial<Dish>) => void
  deleteDish: (id: string) => void
  
  addOrder: (order: Order) => void
  updateOrder: (id: string, updates: Partial<Order>) => void
  deleteOrder: (id: string) => void
  
  addReservation: (reservation: Reservation) => void
  updateReservation: (id: string, updates: Partial<Reservation>) => void
  deleteReservation: (id: string) => void
  
  addStaff: (staff: Staff) => void
  updateStaff: (id: string, updates: Partial<Staff>) => void
  deleteStaff: (id: string) => void
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      dishes: initialDishes,
      orders: initialOrders,
      reservations: initialReservations,
      staff: initialStaff,
      
      addDish: (dish) => set({ dishes: [...get().dishes, dish] }),
      updateDish: (id, updates) => set({
        dishes: get().dishes.map(d => d.id === id ? { ...d, ...updates } : d)
      }),
      deleteDish: (id) => set({
        dishes: get().dishes.filter(d => d.id !== id)
      }),
      
      addOrder: (order) => set({ orders: [...get().orders, order] }),
      updateOrder: (id, updates) => set({
        orders: get().orders.map(o => o.id === id ? { ...o, ...updates } : o)
      }),
      deleteOrder: (id) => set({
        orders: get().orders.filter(o => o.id !== id)
      }),
      
      addReservation: (reservation) => set({
        reservations: [...get().reservations, reservation]
      }),
      updateReservation: (id, updates) => set({
        reservations: get().reservations.map(r => 
          r.id === id ? { ...r, ...updates } : r
        )
      }),
      deleteReservation: (id) => set({
        reservations: get().reservations.filter(r => r.id !== id)
      }),
      
      addStaff: (staff) => set({ staff: [...get().staff, staff] }),
      updateStaff: (id, updates) => set({
        staff: get().staff.map(s => s.id === id ? { ...s, ...updates } : s)
      }),
      deleteStaff: (id) => set({
        staff: get().staff.filter(s => s.id !== id)
      }),
    }),
    {
      name: 'peking-kitty-admin',
    }
  )
)
