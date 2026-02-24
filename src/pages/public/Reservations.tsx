import { useState } from 'react'
import { useLanguageStore } from '../../stores/languageStore'
import { useAdminStore } from '../../stores/adminStore'
import { translations } from '../../i18n'
import { Reservation } from '../../types'

export default function Reservations() {
  const { language } = useLanguageStore()
  const { addReservation } = useAdminStore()
  const t = translations[language].reservations

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    partySize: 2,
    specialRequests: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const reservation: Reservation = {
      id: `RES-${Date.now()}`,
      ...formData,
      status: 'confirmed'
    }
    addReservation(reservation)
    setSubmitted(true)
  }

  const today = new Date().toISOString().split('T')[0]
  const timeSlots = ['11:00', '11:30', '12:00', '12:30', '13:00', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30']

  if (submitted) {
    return (
      <div className="min-h-screen bg-rice-paper flex items-center justify-center py-12">
        <div className="text-center animate-slide-up">
          <div className="text-8xl mb-6">✅</div>
          <h2 className="text-3xl font-display-cn font-bold text-chinese-red mb-4">{t.success}</h2>
          <p className="text-gray-600 mb-8">{t.successMessage}</p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition"
          >
            {language === 'zh' ? '再次预订' : 'Make Another Reservation'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-rice-paper py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-display-cn font-bold text-center text-chinese-red mb-4">
          {t.title}
        </h1>
        <p className="text-center text-gray-600 mb-12">{t.subtitle}</p>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.email}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.date}
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.time}
                  </label>
                  <select
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  >
                    <option value="">{language === 'zh' ? '选择时间' : 'Select time'}</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.partySize}
                  </label>
                  <select
                    required
                    value={formData.partySize}
                    onChange={(e) => setFormData({ ...formData, partySize: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map((num) => (
                      <option key={num} value={num}>
                        {num} {language === 'zh' ? '位' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.specialRequests}
                </label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-chinese-red focus:ring-2 focus:ring-chinese-red/20"
                  placeholder={language === 'zh' ? '过敏信息、特殊需求等...' : 'Allergies, special requests...'}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-chinese-red text-white font-bold rounded-lg hover:bg-red-700 transition transform hover:scale-[1.02]"
              >
                {t.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
