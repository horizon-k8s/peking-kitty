import { Link } from 'react-router-dom'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { useAdminStore } from '../../stores/adminStore'

export default function Home() {
  const { language } = useLanguageStore()
  const { dishes } = useAdminStore()
  const t = translations[language].hero

  const featuredDishes = dishes.slice(0, 4)

  return (
    <div>
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-chinese-red via-red-700 to-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 text-8xl animate-float">🐱</div>
          <div className="absolute bottom-20 right-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>🦆</div>
          <div className="absolute top-1/2 right-1/4 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>🥟</div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-2 bg-imperial-gold/20 rounded-full border border-imperial-gold">
            <span className="text-imperial-gold font-body">
              {language === 'zh' ? '🐱 猫咪大厨的匠心之作 🐱' : '🐱 Crafted by Our Peking Cat Chef 🐱'}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display-cn font-bold text-white mb-4 animate-slide-up">
            {language === 'zh' ? '北京猫餐厅' : 'Peking Cat'}
          </h1>
          
          <p className="text-xl md:text-2xl text-rice-paper mb-8 font-body animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {language === 'zh' ? t.subtitle : t.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link
              to="/menu"
              className="px-8 py-4 bg-imperial-gold text-ink-black font-bold rounded-lg hover:bg-yellow-500 transition transform hover:scale-105"
            >
              {t.ctaMenu}
            </Link>
            <Link
              to="/reservations"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-chinese-red transition transform hover:scale-105"
            >
              {t.ctaReserve}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-rice-paper">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display-cn font-bold text-center text-chinese-red mb-12">
            {language === 'zh' ? '招牌菜品' : 'Featured Dishes'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish, index) => (
              <div 
                key={dish.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 bg-gradient-to-br from-red-100 to-yellow-100 flex items-center justify-center text-6xl">
                  {dish.category === 'dim-sum' ? '🥟' : dish.category === 'peking-duck' ? '🦆' : dish.category === 'sichuan' ? '🌶️' : dish.category === 'noodles' ? '🍜' : dish.category === 'desserts' ? '🍮' : '🧋'}
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-2">
                    {language === 'zh' ? dish.nameZh : dish.nameEn}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {language === 'zh' ? dish.descriptionZh : dish.descriptionEn}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-chinese-red">¥{dish.price}</span>
                    <Link
                      to="/menu"
                      className="px-4 py-2 bg-chinese-red text-white rounded hover:bg-red-700 transition text-sm"
                    >
                      {language === 'zh' ? '查看' : 'View'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-block px-8 py-3 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition"
            >
              {language === 'zh' ? '查看全部菜单 →' : 'View Full Menu →'}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-display-cn font-bold mb-8 text-imperial-gold">
              {language === 'zh' ? '猫咪大厨的故事' : "Chef Cat's Story"}
            </h2>
            <div className="text-8xl mb-6">🐱</div>
            <p className="text-lg leading-relaxed mb-6">
              {language === 'zh' 
                ? '北京猫餐厅的创始人是一只优雅的北京猫——"小虎"。它从小就对烹饪充满热情，经过多年的学习和实践，创立了北京猫餐厅，将传统中华美食与现代烹饪艺术完美结合。'
                : 'The founder of Peking Cat Restaurant is an elegant Peking cat named "Xiao Hu". After years of learning and practice, Xiao Hu founded Peking Cat Restaurant, perfectly blending traditional Chinese cuisine with modern culinary arts.'}
            </p>
            <Link
              to="/about"
              className="inline-block px-6 py-3 border-2 border-imperial-gold text-imperial-gold rounded-lg hover:bg-imperial-gold hover:text-charcoal transition"
            >
              {language === 'zh' ? '了解更多' : 'Learn More'}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-rice-paper">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display-cn font-bold text-center text-chinese-red mb-4">
            {language === 'zh' ? '预订座位' : 'Reserve a Table'}
          </h2>
          <p className="text-center text-gray-600 mb-8">
            {language === 'zh' ? '享受完美的用餐体验' : 'Experience the perfect dining'}
          </p>
          <div className="text-center">
            <Link
              to="/reservations"
              className="inline-block px-10 py-4 bg-chinese-red text-white text-xl font-bold rounded-lg hover:bg-red-700 transition transform hover:scale-105"
            >
              {language === 'zh' ? '立即预订' : 'Book Now'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
