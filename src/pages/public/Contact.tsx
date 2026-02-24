import { useState } from 'react'
import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function Contact() {
  const { language } = useLanguageStore()
  const t = translations[language].contact
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-rice-paper">
      <section className="bg-gradient-to-br from-chinese-red via-red-700 to-charcoal py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-display-cn font-bold text-white mb-4">{t.title}</h1>
          <p className="text-xl text-rice-paper">
            {language === 'zh' ? '期待您的到来' : language === 'es' ? 'Te esperamos' : 'We look forward to hearing from you'}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-chinese-red rounded-full flex items-center justify-center text-white text-xl">📍</div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{t.address}</h3>
                    <p className="text-gray-600">Calle Gran Vía, 28, Madrid</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-chinese-red rounded-full flex items-center justify-center text-white text-xl">📞</div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{t.phone}</h3>
                    <p className="text-gray-600">+34 912 345 678</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-chinese-red rounded-full flex items-center justify-center text-white text-xl">✉️</div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{t.email}</h3>
                    <p className="text-gray-600">info@pekingkitty.es</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-chinese-red rounded-full flex items-center justify-center text-white text-xl">🕐</div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{t.hours}</h3>
                    <p className="text-gray-600">
                      {language === 'zh' ? '周一至周日: 12:00 - 23:00' : language === 'es' ? 'Lunes a Domingo: 12:00 - 23:00' : 'Monday to Sunday: 12:00 - 23:00'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-chinese-red rounded-full flex items-center justify-center text-white text-xl">🅿️</div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{t.parking}</h3>
                    <p className="text-gray-600">
                      {language === 'zh' ? '附近有公共停车场' : language === 'es' ? 'Aparcamiento público cercano' : 'Public parking nearby'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-charcoal">
                {language === 'zh' ? '发送消息' : language === 'es' ? 'Enviar Mensaje' : 'Send a Message'}
              </h2>
              
              {submitted ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                  {language === 'zh' ? '消息已发送！' : language === 'es' ? '¡Mensaje enviado!' : 'Message sent successfully!'}
                </div>
              ) : null}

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
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form.email}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chinese-red focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form.message}</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chinese-red focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-chinese-red text-white font-bold rounded-lg hover:bg-red-700 transition"
                >
                  {t.form.submit}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 bg-gray-200 rounded-xl h-96 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-4">🐱📍</div>
              <p>{language === 'zh' ? '地图占位符' : language === 'es' ? 'Mapa' : 'Map Placeholder'}</p>
              <p>Calle Gran Vía, 28, Madrid</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
