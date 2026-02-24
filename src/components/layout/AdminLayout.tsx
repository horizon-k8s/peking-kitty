import { Outlet, NavLink } from 'react-router-dom'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function AdminLayout() {
  const { language } = useLanguageStore()
  const t = translations[language].admin

  const navItems = [
    { path: '/admin', label: t.dashboard, end: true },
    { path: '/admin/menu', label: t.menu },
    { path: '/admin/orders', label: t.orders },
    { path: '/admin/reservations', label: t.reservations },
    { path: '/admin/staff', label: t.staff },
    { path: '/admin/analytics', label: t.analytics },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-chinese-red text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-display-cn font-bold">北京猫餐厅 - 管理后台</h1>
          <NavLink 
            to="/" 
            className="px-4 py-2 bg-imperial-gold text-ink-black rounded hover:bg-yellow-500 transition"
          >
            ← 返回前台
          </NavLink>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-charcoal text-white min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.end}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded transition ${
                        isActive
                          ? 'bg-chinese-red'
                          : 'hover:bg-gray-700'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
