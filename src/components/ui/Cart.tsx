import { useLanguageStore } from '../../stores/languageStore'
import { useCartStore } from '../../stores/cartStore'
import { translations } from '../../i18n'

export default function Cart() {
  const { language } = useLanguageStore()
  const { items, isOpen, setCartOpen, updateQuantity, removeItem, clearCart, getTotal } = useCartStore()
  const t = translations[language].cart

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={() => setCartOpen(false)}
      />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-rice-paper shadow-xl animate-slide-up">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-imperial-gold/30">
            <h2 className="text-xl font-display-cn font-bold text-chinese-red">{t.title}</h2>
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center text-gray-500 py-12">
                <p className="text-4xl mb-4">🛒</p>
                <p>{t.empty}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.dish.id} className="flex gap-4 p-3 bg-white rounded-lg shadow">
                    <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center text-2xl">
                      🍜
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold">
                        {language === 'zh' ? item.dish.nameZh : item.dish.nameEn}
                      </h3>
                      <p className="text-chinese-red font-bold">
                        ¥{item.dish.price}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.dish.id, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.dish.id, item.quantity + 1)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.dish.id)}
                          className="ml-auto text-red-500 hover:text-red-700"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-imperial-gold/30 p-4 bg-white">
              <div className="flex justify-between mb-4 text-lg font-bold">
                <span>{t.total}:</span>
                <span className="text-chinese-red">¥{getTotal()}</span>
              </div>
              <button
                onClick={clearCart}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition mb-2"
              >
                {language === 'zh' ? '清空购物车' : 'Clear Cart'}
              </button>
              <button
                className="w-full py-3 bg-chinese-red text-white rounded-lg hover:bg-red-700 transition"
                onClick={() => {
                  alert(language === 'zh' ? '结账功能开发中...' : 'Checkout coming soon...')
                }}
              >
                {t.checkout}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
