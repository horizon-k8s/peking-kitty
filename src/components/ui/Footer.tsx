import { Link } from 'react-router-dom'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function Footer() {
  const { language } = useLanguageStore()
  const t = translations[language]

  return (
    <footer className="bg-charcoal text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-imperial-gold rounded-full flex items-center justify-center text-chinese-red text-2xl">
                🐱
              </div>
              <h3 className="text-xl font-logo font-bold">
                {language === 'zh' ? '北京猫餐厅' : 'Peking Cat'}
              </h3>
            </div>
            <p className="text-gray-400 text-sm">
              {language === 'zh' 
                ? '传承中华美食文化，用心对待每一位顾客' 
                : 'Inheriting Chinese food culture, treating every customer with care'}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-imperial-gold">
              {language === 'zh' ? '快速链接' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              <li><Link to="/menu" className="text-gray-400 hover:text-imperial-gold transition">{t.nav.menu}</Link></li>
              <li><Link to="/reservations" className="text-gray-400 hover:text-imperial-gold transition">{t.nav.reservations}</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-imperial-gold transition">{t.nav.about}</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-imperial-gold transition">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-imperial-gold">
              {t.contact.title}
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📍 {language === 'zh' ? '北京市朝阳区建国路88号' : '88 Jianguo Road, Chaoyang District, Beijing'}</li>
              <li>📞 010-12345678</li>
              <li>✉️ info@pekingkitty.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-imperial-gold">
              {language === 'zh' ? '营业时间' : 'Business Hours'}
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>{language === 'zh' ? '周一至周五' : 'Mon - Fri'}: 11:00 - 21:00</li>
              <li>{language === 'zh' ? '周六日' : 'Sat - Sun'}: 10:00 - 22:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 Peking Cat Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
