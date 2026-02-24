import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Language = 'zh' | 'en' | 'es'

interface LanguageState {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const languages: Language[] = ['zh', 'en', 'es']

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'es',
      setLanguage: (language) => set({ language }),
      toggleLanguage: () => set((state) => { 
        const currentIndex = languages.indexOf(state.language)
        const nextIndex = (currentIndex + 1) % languages.length
        return { language: languages[nextIndex] }
      }),
    }),
    {
      name: 'peking-kitty-language',
    }
  )
)
