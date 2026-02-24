export interface Dish {
  id: string
  nameZh: string
  nameEn: string
  nameEs: string
  descriptionZh: string
  descriptionEn: string
  descriptionEs: string
  price: number
  category: DishCategory
  image?: string
  spicyLevel: 0 | 1 | 2 | 3
  vegetarian: boolean
  available: boolean
}

export type DishCategory = 
  | 'dim-sum'
  | 'peking-duck'
  | 'sichuan'
  | 'noodles'
  | 'desserts'
  | 'drinks'

export interface SetMenu {
  id: string
  nameZh: string
  nameEn: string
  nameEs: string
  descriptionZh: string
  descriptionEn: string
  descriptionEs: string
  price: number
  available: boolean
  items: string[]
}

export interface CartItem {
  dish: Dish
  quantity: number
  specialInstructions?: string
}

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'completed' | 'cancelled'

export interface OrderItem {
  dishId: string
  dishName: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  customerName: string
  customerPhone: string
  customerEmail: string
  type: 'delivery' | 'pickup'
  createdAt: string
}

export type ReservationStatus = 'confirmed' | 'seated' | 'completed' | 'no-show'

export interface Reservation {
  id: string
  name: string
  phone: string
  email: string
  date: string
  time: string
  partySize: number
  specialRequests?: string
  status: ReservationStatus
}

export type StaffRole = 'manager' | 'chef' | 'server' | 'cashier'

export interface Staff {
  id: string
  name: string
  role: StaffRole
  phone: string
  email: string
  avatar?: string
}

export interface Review {
  id: string
  customerName: string
  rating: number
  commentZh: string
  commentEn: string
  commentEs: string
  date: string
  avatar?: string
}
