import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function Dashboard() {
  const { language } = useLanguageStore()
  const { orders, reservations, dishes } = useAdminStore()
  const t = translations[language].admin

  const today = new Date().toISOString().split('T')[0]
  const todayOrders = orders.filter(o => o.createdAt.startsWith(today))
  const todayRevenue = todayOrders.reduce((acc, o) => acc + o.total, 0)
  const todayReservations = reservations.filter(r => r.date === today)
  const activeOrders = orders.filter(o => ['new', 'preparing'].includes(o.status))

  const stats = [
    {
      label: t.todayRevenue,
      value: `€${todayRevenue.toFixed(2)}`,
      icon: '💰',
      color: 'bg-green-500',
    },
    {
      label: t.activeOrders,
      value: activeOrders.length.toString(),
      icon: '📋',
      color: 'bg-blue-500',
    },
    {
      label: t.todayReservations,
      value: todayReservations.length.toString(),
      icon: '📅',
      color: 'bg-purple-500',
    },
    {
      label: language === 'zh' ? '菜品数量' : language === 'es' ? 'Platos' : 'Total Dishes',
      value: dishes.length.toString(),
      icon: '🥢',
      color: 'bg-orange-500',
    },
  ]

  const recentOrders = orders.slice(0, 5)
  const upcomingReservations = todayReservations.filter(r => r.status === 'confirmed').slice(0, 5)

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

  return (
    <div>
      <h1 className="text-3xl font-bold text-charcoal mb-8">{t.dashboard}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-3xl font-bold text-charcoal mt-1">{stat.value}</p>
              </div>
              <div className={`w-14 h-14 ${stat.color} rounded-full flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '最近订单' : language === 'es' ? 'Pedidos Recientes' : 'Recent Orders'}
          </h2>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-charcoal">{order.id}</p>
                  <p className="text-sm text-gray-500">{order.customerName} • {order.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-chinese-red">€{order.total.toFixed(2)}</p>
                  <span className={`text-xs px-2 py-1 rounded ${getStatusColor(order.status)}`}>
                    {t[order.status as keyof typeof t] || order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '今日预订' : language === 'es' ? 'Reservas de Hoy' : "Today's Reservations"}
          </h2>
          <div className="space-y-4">
            {upcomingReservations.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                {language === 'zh' ? '暂无预订' : language === 'es' ? 'Sin reservas' : 'No reservations'}
              </p>
            ) : (
              upcomingReservations.map((res) => (
                <div key={res.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-charcoal">{res.name}</p>
                    <p className="text-sm text-gray-500">{res.time} • {res.partySize} {language === 'zh' ? '人' : language === 'es' ? 'comensales' : 'guests'}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${res.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {t[res.status as keyof typeof t] || res.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
