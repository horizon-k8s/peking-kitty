import { useState } from 'react'
import { useLanguageStore } from '../../stores/languageStore'
import { useAdminStore } from '../../stores/adminStore'
import { useCartStore } from '../../stores/cartStore'
import { translations } from '../../i18n'
import { DishCategory } from '../../types'

const categories: DishCategory[] = ['dim-sum', 'peking-duck', 'sichuan', 'noodles', 'desserts', 'drinks']

export default function Menu() {
  const { language } = useLanguageStore()
  const { dishes } = useAdminStore()
  const { addItem } = useCartStore()
  const [selectedCategory, setSelectedCategory] = useState<DishCategory | 'all'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const t = translations[language].menu

  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = selectedCategory === 'all' || dish.category === selectedCategory
    const matchesSearch = 
      (language === 'zh' ? dish.nameZh : dish.nameEn).toLowerCase().includes(searchTerm.toLowerCase()) ||
      (language === 'zh' ? dish.descriptionZh : dish.descriptionEn).toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch && dish.available
  })

  const getCategoryIcon = (category: DishCategory) => {
    const icons: Record<DishCategory, string> = {
      'dim-sum': '🥟',
      'peking-duck': '🦆',
      'sichuan': '🌶️',
      'noodles': '🍜',
      'desserts': '🍮',
      'drinks': '🧋'
    }
    return icons[category]
  }

  return (
    <div className="min-h-screen bg-rice-paper py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-display-cn font-bold text-center text-chinese-red mb-4">
          {t.title}
        </h1>
        
        <div className="mb-8">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md mx-auto block px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full transition ${
              selectedCategory === 'all'
                ? 'bg-chinese-red text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {language === 'zh' ? '全部' : 'All'}
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition flex items-center gap-2 ${
                selectedCategory === category
                  ? 'bg-chinese-red text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span>{getCategoryIcon(category)}</span>
              <span>{t.categories[category]}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-48 bg-gradient-to-br from-red-100 to-yellow-100 flex items-center justify-center text-7xl">
                {getCategoryIcon(dish.category)}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold">
                    {language === 'zh' ? dish.nameZh : dish.nameEn}
                  </h3>
                  <div className="flex gap-1">
                    {dish.spicyLevel > 0 && (
                      <span className="text-red-500">{'🌶️'.repeat(dish.spicyLevel)}</span>
                    )}
                    {dish.vegetarian && (
                      <span className="text-green-500">🥬</span>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {language === 'zh' ? dish.descriptionZh : dish.descriptionEn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-chinese-red">¥{dish.price}</span>
                  <button
                    onClick={() => addItem(dish)}
                    className="px-4 py-2 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                  >
                    <span>+</span>
                    <span>{t.addToCart}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">🔍</p>
            <p>{language === 'zh' ? '没有找到匹配的菜品' : 'No dishes found'}</p>
          </div>
        )}
      </div>
    </div>
  )
}
