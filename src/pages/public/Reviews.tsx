import { useState } from 'react'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'
import { Review } from '../../types'

const initialReviews: Review[] = [
  {
    id: '1',
    customerName: 'María García',
    rating: 5,
    commentZh: '非常好吃！猫咪大厨太可爱了',
    commentEn: 'Amazing food! The cat chef is so cute!',
    commentEs: '¡Comida increíble! El chef gato es adorable',
    date: '2024-01-15',
  },
  {
    id: '2',
    customerName: 'John Smith',
    rating: 4,
    commentZh: '北京烤鸭很正宗，服务也很好',
    commentEn: 'Peking duck was authentic, great service too',
    commentEs: 'El pato pekinés era auténtico, gran servicio',
    date: '2024-01-10',
  },
  {
    id: '3',
    customerName: 'Carlos López',
    rating: 5,
    commentZh: '环境优雅，菜品精美，强力推荐！',
    commentEn: 'Elegant atmosphere, beautiful dishes, highly recommended!',
    commentEs: 'Ambiente elegante, platos hermosos, ¡altamente recomendado!',
    date: '2024-01-08',
  },
]

export default function Reviews() {
  const { language } = useLanguageStore()
  const t = translations[language].reviews
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' })
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newReview: Review = {
      id: Date.now().toString(),
      customerName: formData.name,
      rating: formData.rating,
      commentZh: formData.comment,
      commentEn: formData.comment,
      commentEs: formData.comment,
      date: new Date().toISOString().split('T')[0],
    }
    setReviews([newReview, ...reviews])
    setFormData({ name: '', rating: 5, comment: '' })
    setShowForm(false)
  }

  const getComment = (review: Review) => {
    if (language === 'zh') return review.commentZh
    if (language === 'es') return review.commentEs
    return review.commentEn
  }

  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length

  return (
    <div className="min-h-screen bg-rice-paper">
      <section className="bg-gradient-to-br from-chinese-red via-red-700 to-charcoal py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-display-cn font-bold text-white mb-4">{t.title}</h1>
          <p className="text-xl text-rice-paper">
            {language === 'zh' ? '顾客的真实评价' : language === 'es' ? 'Reseñas reales de clientes' : 'Real reviews from our customers'}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <div className="flex items-center justify-center gap-4">
              <div className="text-6xl text-imperial-gold">⭐</div>
              <div>
                <div className="text-4xl font-bold text-charcoal">{avgRating.toFixed(1)}</div>
                <div className="text-gray-500">{t.averageRating}</div>
              </div>
              <div className="ml-4 text-gray-500">
                ({reviews.length} {language === 'zh' ? '条评价' : language === 'es' ? 'reseñas' : 'reviews'})
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-8 py-3 bg-imperial-gold text-ink-black font-bold rounded-lg hover:bg-yellow-500 transition"
            >
              {t.writeReview}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-charcoal">{t.writeReview}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form.name}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chinese-red focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form.rating}</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="text-3xl focus:outline-none"
                      >
                        {star <= formData.rating ? '⭐' : '☆'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form.comment}</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chinese-red focus:border-transparent"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-chinese-red text-white font-bold rounded-lg hover:bg-red-700 transition"
                  >
                    {t.form.submit}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-3 bg-gray-300 text-charcoal font-bold rounded-lg hover:bg-gray-400 transition"
                  >
                    {language === 'zh' ? '取消' : language === 'es' ? 'Cancelar' : 'Cancel'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-chinese-red/10 rounded-full flex items-center justify-center text-2xl">🐱</div>
                    <div>
                      <h3 className="font-bold text-charcoal">{review.customerName}</h3>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  <div className="text-imperial-gold">
                    {'⭐'.repeat(review.rating)}
                  </div>
                </div>
                <p className="text-gray-600">{getComment(review)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
