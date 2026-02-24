import { Order } from '../types'

export const initialOrders: Order[] = [
  {
    id: 'ORD-001',
    items: [
      { dishId: '1', dishName: '虾饺皇 x2', quantity: 2, price: 64 },
      { dishId: '4', dishName: '北京烤鸭', quantity: 1, price: 298 },
    ],
    total: 362,
    status: 'new',
    customerName: '张伟',
    customerPhone: '13800138000',
    customerEmail: 'zhangwei@email.com',
    type: 'pickup',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ORD-002',
    items: [
      { dishId: '7', dishName: '宫保鸡丁', quantity: 2, price: 116 },
      { dishId: '9', dishName: '担担面', quantity: 1, price: 32 },
    ],
    total: 148,
    status: 'preparing',
    customerName: '李娜',
    customerPhone: '13900139000',
    customerEmail: 'lina@email.com',
    type: 'delivery',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'ORD-003',
    items: [
      { dishId: '12', dishName: '杨枝甘露', quantity: 2, price: 76 },
    ],
    total: 76,
    status: 'ready',
    customerName: '王强',
    customerPhone: '13700137000',
    customerEmail: 'wangqiang@email.com',
    type: 'pickup',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'ORD-004',
    items: [
      { dishId: '6', dishName: '麻辣火锅', quantity: 1, price: 188 },
      { dishId: '2', dishName: '流沙包', quantity: 3, price: 84 },
    ],
    total: 272,
    status: 'completed',
    customerName: '赵敏',
    customerPhone: '13600136000',
    customerEmail: 'zhaomin@email.com',
    type: 'delivery',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
]
