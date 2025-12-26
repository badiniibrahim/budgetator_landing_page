import { useTranslation } from 'react-i18next';
import { assets } from '../config/assets';

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-background-light py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Contenu texte */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-xl mx-auto lg:mx-0">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 font-semibold text-base shadow-sm">
                {t('hero.downloadApp')}
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 font-semibold text-base">
                {t('hero.viewDemo')}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <span className="px-4 py-2 bg-surface border border-border rounded-full text-sm text-text-secondary font-medium">
                {t('hero.badge1')}
              </span>
              <span className="px-4 py-2 bg-surface border border-border rounded-full text-sm text-text-secondary font-medium">
                {t('hero.badge2')}
              </span>
              <span className="px-4 py-2 bg-surface border border-border rounded-full text-sm text-text-secondary font-medium">
                {t('hero.badge3')}
              </span>
            </div>
          </div>

          {/* Mockup téléphone */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Cadre du téléphone */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-[360px] mx-auto">
                {/* Ombre portée */}
                <div className="absolute -inset-4 bg-primary opacity-10 rounded-[3rem] blur-2xl"></div>
                
                {/* Téléphone */}
                <div className="relative bg-text-primary rounded-[2.5rem] p-2 shadow-2xl">
                  {/* Barre de statut */}
                  <div className="bg-text-primary rounded-t-[2rem] h-8 flex items-center justify-center relative">
                    {/* Encoche */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-text-primary rounded-b-2xl"></div>
                    {/* Barre de statut */}
                    <div className="flex items-center justify-between w-full px-6 pt-1">
                      <span className="text-white text-xs font-medium">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2 border border-white rounded-sm"></div>
                        <div className="w-6 h-3 border-2 border-white rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Écran */}
                  <div className="bg-surface rounded-b-[2rem] overflow-hidden">
                    <img
                      src={assets.heroMockup}
                      alt="Budgetator App Screenshot"
                      className="w-full h-auto object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/vite.svg';
                      }}
                    />
                  </div>
                  
                  {/* Bouton home (barre en bas) */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-text-secondary rounded-full opacity-30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

