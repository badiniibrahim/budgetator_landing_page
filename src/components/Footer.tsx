import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-background-light border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Budgetator</h3>
            <p className="text-text-secondary text-sm">
              Gérez votre budget avec intelligence et simplicité.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Liens</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://sites.google.com/view/budgetator/terms-conditions?authuser=2" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-text-primary text-sm transition-colors"
                >
                  {t('footer.legal')}
                </a>
              </li>
              <li>
                <a 
                  href="https://sites.google.com/view/budgetator/privacy-policy?authuser=2" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-text-primary text-sm transition-colors"
                >
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-text-primary text-sm transition-colors">
                  {t('footer.contact')}
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Langue</h4>
            <LanguageSwitcher />
          </div>
        </div>
        
        <div className="text-center text-text-secondary text-sm border-t border-border pt-8">
          <p>&copy; {new Date().getFullYear()} Budgetator. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

