import { useState } from 'react'
import { Menu, X, BrainCircuit } from 'lucide-react'
import { Button } from '@/components/ui'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { cn } from '@/utils/helpers'
import { useTranslation } from 'react-i18next'
import { navigationLinks } from '@/data/content'

export function Navbar() {
  const { isScrolled } = useScrollPosition()
  const [isOpen, setIsOpen] = useState(false)
  const { t, i18n } = useTranslation()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const navbarHeight = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - navbarHeight
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsOpen(false)
  }

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'de' : 'en')
  }

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm'
          : 'bg-white'
      )}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-grey-900">
              AI<span className="text-blue-500">Hub</span>Nexus
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-slate-600 hover:text-primary transition-colors"
              >
                {t(link.labelKey)}
              </a>
            ))}
          </div>

          {/* CTA Button & Language Switcher */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-primary border border-slate-200 rounded-lg hover:border-primary transition-colors"
            >
              {i18n.language === 'en' ? 'DE' : 'EN'}
            </button>
            <a href="#contact">
              <Button size="sm">
                {t('nav.getStarted')}
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 transition-all duration-300 overflow-hidden',
          isOpen ? 'max-h-96 opacity-100 shadow-md' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-6 py-4 space-y-4">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-slate-600 hover:text-primary transition-colors py-2"
            >
              {t(link.labelKey)}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-200 flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-primary border border-slate-200 rounded-lg hover:border-primary transition-colors"
            >
              {i18n.language === 'en' ? 'DE' : 'EN'}
            </button>
            <a href="#contact" onClick={() => setIsOpen(false)} className="flex-1">
              <Button className="w-full">
                {t('nav.getStarted')}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}