import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function Analytics() {
  const { language } = useLanguageStore()
  const { orders, reservations, dishes, staff } = useAdminStore()
  const t = translations[language].admin

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0)
  const completedOrders = orders.filter(o => o.status === 'completed').length
  const totalGuests = reservations.reduce((acc, r) => acc + r.partySize, 0)
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0

  const ordersByStatus = {
    new: orders.filter(o => o.status === 'new').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  }

  const ordersByType = {
    delivery: orders.filter(o => o.type === 'delivery').length,
    pickup: orders.filter(o => o.type === 'pickup').length,
  }

  const reservationsByStatus = {
    confirmed: reservations.filter(r => r.status === 'confirmed').length,
    seated: reservations.filter(r => r.status === 'seated').length,
    completed: reservations.filter(r => r.status === 'completed').length,
    noShow: reservations.filter(r => r.status === 'no-show').length,
  }

  const dishesByCategory = dishes.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const staffByRole = staff.reduce((acc, s) => {
    acc[s.role] = (acc[s.role] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const maxOrders = Math.max(...Object.values(ordersByStatus), 1)
  const maxCategory = Math.max(...Object.values(dishesByCategory), 1)

  return (
    <div>
      <h1 className="text-3xl font-bold text-charcoal mb-8">{t.analytics}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500">{t.revenue}</p>
          <p className="text-3xl font-bold text-charcoal">€{totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500">{t.ordersCount}</p>
          <p className="text-3xl font-bold text-charcoal">{completedOrders}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500">{language === 'zh' ? '总顾客数' : language === 'es' ? 'Total Clientes' : 'Total Guests'}</p>
          <p className="text-3xl font-bold text-charcoal">{totalGuests}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500">{language === 'zh' ? '平均订单' : language === 'es' ? 'Pedido Medio' : 'Avg Order'}</p>
          <p className="text-3xl font-bold text-charcoal">€{avgOrderValue.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '订单状态分布' : language === 'es' ? 'Estado de Pedidos' : 'Order Status Distribution'}
          </h2>
          <div className="space-y-3">
            {Object.entries(ordersByStatus).map(([status, count]) => (
              <div key={status}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{t[status as keyof typeof t] || status}</span>
                  <span className="font-medium">{count}</span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-chinese-red rounded-full transition-all"
                    style={{ width: `${(count / maxOrders) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '订单类型' : language === 'es' ? 'Tipo de Pedidos' : 'Order Types'}
          </h2>
          <div className="flex justify-center items-center gap-8">
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center text-3xl font-bold text-purple-600 mb-2">
                {ordersByType.pickup}
              </div>
              <p className="text-gray-600">{language === 'zh' ? '自取' : language === 'es' ? 'Recoger' : 'Pickup'}</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-bold text-orange-600 mb-2">
                {ordersByType.delivery}
              </div>
              <p className="text-gray-600">{language === 'zh' ? '外卖' : language === 'es' ? 'Reparto' : 'Delivery'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '菜品分类' : language === 'es' ? 'Categorías de Platos' : 'Dishes by Category'}
          </h2>
          <div className="space-y-3">
            {Object.entries(dishesByCategory).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{translations[language].menu.categories[category as keyof typeof translations.zh.menu.categories.categories] || category}</span>
                  <span className="font-medium">{count}</span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-imperial-gold rounded-full transition-all"
                    style={{ width: `${(count / maxCategory) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '预订状态' : language === 'es' ? 'Estado de Reservas' : 'Reservation Status'}
          </h2>
          <div className="space-y-3">
            {Object.entries(reservationsByStatus).map(([status, count]) => {
              const statusKey = status === 'noShow' ? 'noShow' : status
              return (
                <div key={status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{t[statusKey as keyof typeof t] || status}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all"
                      style={{ width: `${reservations.length > 0 ? (count / reservations.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '员工分布' : language === 'es' ? 'Distribución del Personal' : 'Staff Distribution'}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(staffByRole).map(([role, count]) => {
              const roleLabels: Record<string, string> = {
                manager: t.manager,
                chef: t.chef,
                server: t.server,
                cashier: t.cashier,
              }
              const colors: Record<string, string> = {
                manager: 'bg-purple-500',
                chef: 'bg-orange-500',
                server: 'bg-blue-500',
                cashier: 'bg-green-500',
              }
              return (
                <div key={role} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-full ${colors[role]} flex items-center justify-center text-white font-bold`}>
                    {count}
                  </div>
                  <span className="text-charcoal">{roleLabels[role]}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-charcoal mb-4">
            {language === 'zh' ? '热门菜品 (模拟)' : language === 'es' ? 'Platos Populares (Sim)' : 'Popular Dishes (Mock)'}
          </h2>
          <div className="space-y-3">
            {dishes.slice(0, 5).map((dish, index) => {
              const mockOrders = Math.floor(Math.random() * 50) + 10
              return (
                <div key={dish.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-chinese-red text-white rounded-full flex items-center justify-center text-xs">
                      {index + 1}
                    </span>
                    <span className="text-charcoal">
                      {language === 'zh' ? dish.nameZh : language === 'es' ? dish.nameEs : dish.nameEn}
                    </span>
                  </div>
                  <span className="text-gray-500">{mockOrders} {language === 'zh' ? '份' : language === 'es' ? 'pedidos' : 'orders'}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
