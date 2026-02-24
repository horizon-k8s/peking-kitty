import { useLanguageStore } from '../../stores/languageStore'
import { translations } from '../../i18n'

export default function About() {
  const { language } = useLanguageStore()
  const t = translations[language].about

  return (
    <div className="min-h-screen bg-rice-paper">
      <section className="bg-gradient-to-br from-chinese-red to-charcoal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-display-cn font-bold mb-4">{t.title}</h1>
          <p className="text-xl text-rice-paper">{t.subtitle}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-block text-8xl mb-4">🐱</div>
                <h2 className="text-3xl font-display-cn font-bold text-chinese-red">
                  {language === 'zh' ? '小虎' : 'Xiao Hu'}
                </h2>
                <p className="text-gray-600">
                  {language === 'zh' ? '创始人 & 行政总厨' : 'Founder & Executive Chef'}
                </p>
              </div>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-lg">{t.story.p1}</p>
                <p className="text-lg">{t.story.p2}</p>
                <p className="text-lg">{t.story.p3}</p>
                <p className="text-lg">{t.story.p4}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-display-cn font-bold mb-6 text-imperial-gold">
              {t.philosophy}
            </h2>
            <p className="text-xl leading-relaxed">
              {t.philosophyText}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display-cn font-bold text-center text-chinese-red mb-12">
            {t.awards}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '🏆', title: '2023', desc: language === 'zh' ? '米其林推荐' : 'Michelin Recommended' },
              { icon: '⭐', title: '2022', desc: language === 'zh' ? '最佳中餐厅' : 'Best Chinese Restaurant' },
              { icon: '🎖️', title: '2021', desc: language === 'zh' ? '顾客满意度冠军' : 'Customer Satisfaction Champion' }
            ].map((award, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition">
                <div className="text-5xl mb-4">{award.icon}</div>
                <h3 className="text-xl font-bold text-chinese-red">{award.title}</h3>
                <p className="text-gray-600">{award.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
