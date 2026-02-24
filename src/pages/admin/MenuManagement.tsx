import { useState } from 'react'
import { useAdminStore } from '../../stores/adminStore'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { Dish, DishCategory } from '../../types'

const categories: DishCategory[] = ['dim-sum', 'peking-duck', 'sichuan', 'noodles', 'desserts', 'drinks']

const emptyDish: Partial<Dish> = {
  nameZh: '',
  nameEn: '',
  nameEs: '',
  descriptionZh: '',
  descriptionEn: '',
  descriptionEs: '',
  price: 0,
  category: 'dim-sum',
  spicyLevel: 0,
  vegetarian: false,
  available: true,
}

export default function MenuManagement() {
  const { language } = useLanguageStore()
  const { dishes, addDish, updateDish, deleteDish } = useAdminStore()
  const t = translations[language].admin
  const [showModal, setShowModal] = useState(false)
  const [editingDish, setEditingDish] = useState<Partial<Dish> | null>(null)
  const [filter, setFilter] = useState<DishCategory | 'all'>('all')

  const getDishName = (dish: Dish) => {
    if (language === 'zh') return dish.nameZh
    if (language === 'es') return dish.nameEs
    return dish.nameEn
  }

  const getDescription = (dish: Dish) => {
    if (language === 'zh') return dish.descriptionZh
    if (language === 'es') return dish.descriptionEs
    return dish.descriptionEn
  }

  const handleSave = () => {
    if (!editingDish) return
    
    if (editingDish.id) {
      updateDish(editingDish.id, editingDish)
    } else {
      const newDish: Dish = {
        ...editingDish as Dish,
        id: Date.now().toString(),
      }
      addDish(newDish)
    }
    setShowModal(false)
    setEditingDish(null)
  }

  const handleEdit = (dish: Dish) => {
    setEditingDish(dish)
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    if (confirm(language === 'zh' ? '确定删除？' : language === 'es' ? '¿Eliminar?' : 'Delete this dish?')) {
      deleteDish(id)
    }
  }

  const filteredDishes = filter === 'all' ? dishes : dishes.filter(d => d.category === filter)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-charcoal">{t.menu}</h1>
        <button
          onClick={() => { setEditingDish(emptyDish); setShowModal(true) }}
          className="px-4 py-2 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition"
        >
          + {t.addDish}
        </button>
      </div>

      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
        >
          {t.all}
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg transition ${filter === cat ? 'bg-chinese-red text-white' : 'bg-gray-200 text-charcoal hover:bg-gray-300'}`}
          >
            {translations[language].menu.categories[cat]}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.dishName}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.category}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.price}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.available}</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredDishes.map(dish => (
              <tr key={dish.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-medium text-charcoal">{getDishName(dish)}</p>
                  <p className="text-sm text-gray-500">{getDescription(dish)}</p>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {translations[language].menu.categories[dish.category]}
                </td>
                <td className="px-6 py-4 font-bold text-chinese-red">
                  €{dish.price.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${dish.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {dish.available ? '✓' : '✗'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(dish)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
                    >
                      {t.edit}
                    </button>
                    <button
                      onClick={() => handleDelete(dish.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
                    >
                      {t.delete}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && editingDish && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-charcoal mb-6">
                {editingDish.id ? t.editDish : t.addDish}
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.dishNameZh}</label>
                  <input
                    type="text"
                    value={editingDish.nameZh || ''}
                    onChange={e => setEditingDish({ ...editingDish, nameZh: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.dishNameEn}</label>
                  <input
                    type="text"
                    value={editingDish.nameEn || ''}
                    onChange={e => setEditingDish({ ...editingDish, nameEn: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre (ES)</label>
                  <input
                    type="text"
                    value={editingDish.nameEs || ''}
                    onChange={e => setEditingDish({ ...editingDish, nameEs: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.description} (ZH)</label>
                  <textarea
                    value={editingDish.descriptionZh || ''}
                    onChange={e => setEditingDish({ ...editingDish, descriptionZh: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={2}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.description} (EN)</label>
                  <textarea
                    value={editingDish.descriptionEn || ''}
                    onChange={e => setEditingDish({ ...editingDish, descriptionEn: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={2}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.description} (ES)</label>
                  <textarea
                    value={editingDish.descriptionEs || ''}
                    onChange={e => setEditingDish({ ...editingDish, descriptionEs: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.price} (€)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingDish.price || 0}
                    onChange={e => setEditingDish({ ...editingDish, price: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.category}</label>
                  <select
                    value={editingDish.category || 'dim-sum'}
                    onChange={e => setEditingDish({ ...editingDish, category: e.target.value as DishCategory })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{translations[language].menu.categories[cat]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Spicy Level</label>
                  <select
                    value={editingDish.spicyLevel || 0}
                    onChange={e => setEditingDish({ ...editingDish, spicyLevel: parseInt(e.target.value) as 0|1|2|3 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value={0}>0</option>
                    <option value={1}>1 🌶️</option>
                    <option value={2}>2 🌶️🌶️</option>
                    <option value={3}>3 🌶️🌶️🌶️</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{language === 'zh' ? '素食' : language === 'es' ? 'Vegetariano' : 'Vegetarian'}</label>
                  <select
                    value={editingDish.vegetarian ? 'true' : 'false'}
                    onChange={e => setEditingDish({ ...editingDish, vegetarian: e.target.value === 'true' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="false">{language === 'zh' ? '否' : language === 'es' ? 'No' : 'No'}</option>
                    <option value="true">{language === 'zh' ? '是' : language === 'es' ? 'Sí' : 'Yes'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.available}</label>
                  <select
                    value={editingDish.available ? 'true' : 'false'}
                    onChange={e => setEditingDish({ ...editingDish, available: e.target.value === 'true' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="true">{language === 'zh' ? '是' : language === 'es' ? 'Sí' : 'Yes'}</option>
                    <option value="false">{language === 'zh' ? '否' : language === 'es' ? 'No' : 'No'}</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-chinese-red text-white font-bold rounded-lg hover:bg-red-700 transition"
                >
                  {t.save}
                </button>
                <button
                  onClick={() => { setShowModal(false); setEditingDish(null) }}
                  className="flex-1 py-3 bg-gray-300 text-charcoal font-bold rounded-lg hover:bg-gray-400 transition"
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
