import { Reservation } from '../types'

const today = new Date().toISOString().split('T')[0]

export const initialReservations: Reservation[] = [
  {
    id: 'RES-001',
    name: '陈明',
    phone: '18800188000',
    email: 'chenming@email.com',
    date: today,
    time: '18:00',
    partySize: 4,
    specialRequests: '需要宝宝椅',
    status: 'confirmed',
  },
  {
    id: 'RES-002',
    name: '刘芳',
    phone: '18700187000',
    email: 'liufang@email.com',
    date: today,
    time: '19:30',
    partySize: 2,
    specialRequests: '靠窗位置',
    status: 'confirmed',
  },
  {
    id: 'RES-003',
    name: '杨洋',
    phone: '18600186000',
    email: 'yangyang@email.com',
    date: today,
    time: '20:00',
    partySize: 6,
    specialRequests: '庆祝生日',
    status: 'seated',
  },
  {
    id: 'RES-004',
    name: '周杰',
    phone: '18500185000',
    email: 'zhoujie@email.com',
    date: today,
    time: '12:00',
    partySize: 3,
    status: 'completed',
  },
  {
    id: 'RES-005',
    name: '吴静',
    phone: '18400184000',
    email: 'wujing@email.com',
    date: today,
    time: '13:00',
    partySize: 2,
    status: 'no-show',
  },
]
