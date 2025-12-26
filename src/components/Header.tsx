import { useTranslation } from 'react-i18next';
import { assets } from '../config/assets';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header = () => {
  const { t } = useTranslation();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img
              src={assets.logo}
              alt="Budgetator Logo"
              className="h-8 w-auto"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="ml-2 text-xl font-bold text-text-primary">Budgetator</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('features')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              {t('nav.features')}
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              {t('nav.howItWorks')}
            </button>
            <button
              onClick={() => scrollToSection('security')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              {t('nav.security')}
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              {t('nav.faq')}
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
              {t('header.download')}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

