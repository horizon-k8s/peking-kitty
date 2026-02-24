import { useState } from 'react'
import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { OrderStatus } from '../../types'

export default function OrderManagement() {
  const { language } = useLanguageStore()
  const { orders, updateOrder } = useAdminStore()
  const t = translations[language].admin
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800'
      case 'preparing': return 'bg-yellow-100 text-yellow-800'
      case 'ready': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrder(orderId, { status: newStatus })
  }

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  const statusOptions: OrderStatus[] = ['new', 'preparing', 'ready', 'completed', 'cancelled']

  return (
    <div>
      <h1 className="text-3xl font-bold text-charcoal mb-8">{t.orders}</h1>

      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
        >
          {t.all}
        </button>
        {statusOptions.map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg transition ${filter === status ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
          >
            {t[status as keyof typeof t]}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '顾客' : language === 'es' ? 'Cliente' : 'Customer'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '类型' : language === 'es' ? 'Tipo' : 'Type'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{language === 'zh' ? '订单内容' : language === 'es' ? 'Contenido' : 'Items'}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.total}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.status}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-charcoal">{order.id}</td>
                <td className="px-6 py-4">
                  <p className="text-charcoal">{order.customerName}</p>
                  <p className="text-sm text-gray-500">{order.customerPhone}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${order.type === 'delivery' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>
                    {language === 'zh' ? (order.type === 'delivery' ? '外卖' : '自取') : language === 'es' ? (order.type === 'delivery' ? 'Reparto' : 'Recoger') : order.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                    className="text-chinese-red hover:underline text-sm"
                  >
                    {order.items.length} {language === 'zh' ? '项' : language === 'es' ? 'artículos' : 'items'}
                    {selectedOrder === order.id && (
                      <div className="mt-2 text-charcoal">
                        {order.items.map((item, i) => (
                          <div key={i} className="text-xs">
                            {item.dishName} x{item.quantity} = €{item.price.toFixed(2)}
                          </div>
                        ))}
                      </div>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4 font-bold text-chinese-red">
                  €{order.total.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${getStatusColor(order.status)}`}>
                    {t[order.status as keyof typeof t]}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={e => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-chinese-red focus:border-chinese-red"
                  >
                    {statusOptions.map(status => (
                      <option key={status} value={status}>{t[status as keyof typeof t]}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
