import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLanguageStore } from '../../stores/languageStore'
import { useCartStore } from '../../stores/cartStore'
import { translations } from '../../i18n'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, toggleLanguage } = useLanguageStore()
  const { items, toggleCart } = useCartStore()
  const t = translations[language]

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/menu', label: t.nav.menu },
    { path: '/reservations', label: t.nav.reservations },
    { path: '/about', label: t.nav.about },
    { path: '/contact', label: t.nav.contact },
    { path: '/reviews', label: t.nav.reviews },
  ]

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-chinese-red text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-imperial-gold rounded-full flex items-center justify-center text-chinese-red text-2xl">
              🐱
            </div>
            <div>
              <h1 className="text-2xl font-logo font-bold">
                {language === 'zh' ? '北京猫餐厅' : 'Peking Cat'}
              </h1>
              <p className="text-xs text-imperial-gold hidden sm:block">
                {language === 'zh' ? '正宗中华美食' : 'Authentic Chinese Cuisine'}
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `font-body hover:text-imperial-gold transition ${
                    isActive ? 'text-imperial-gold font-bold' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 border border-imperial-gold rounded hover:bg-imperial-gold hover:text-chinese-red transition text-sm font-body"
            >
              {language === 'zh' ? 'EN' : '中'}
            </button>

            <button
              onClick={toggleCart}
              className="relative p-2 hover:bg-chinese-red/80 rounded transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-imperial-gold text-chinese-red text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 hover:text-imperial-gold transition ${
                    isActive ? 'text-imperial-gold font-bold' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
