import { useTranslation } from 'react-i18next';
import { assets } from '../config/assets';

interface ScreenshotCardProps {
  image: string;
  title: string;
  description: string;
}

const ScreenshotCard = ({ image, title, description }: ScreenshotCardProps) => {
  return (
    <div className="flex flex-col items-center">
      {/* Mockup téléphone */}
      <div className="relative mb-6">
        <div className="relative w-[280px] sm:w-[320px] mx-auto">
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
                src={image}
                alt={title}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/vite.svg';
                }}
              />
            </div>
            
            {/* Bouton home */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-text-secondary rounded-full opacity-30"></div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="text-center max-w-sm">
        <h3 className="text-xl font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary">{description}</p>
      </div>
    </div>
  );
};

export const AppScreenshots = () => {
  const { t } = useTranslation();

  const screenshots = [
    {
      image: assets.featureShot1,
      title: t('screenshots.screen1.title'),
      description: t('screenshots.screen1.description'),
    },
    {
      image: assets.featureShot2,
      title: t('screenshots.screen2.title'),
      description: t('screenshots.screen2.description'),
    },
    {
      image: assets.featureShot3,
      title: t('screenshots.screen3.title'),
      description: t('screenshots.screen3.description'),
    },
  ];

  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {t('screenshots.title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('screenshots.subtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {screenshots.map((screenshot, index) => (
            <ScreenshotCard
              key={index}
              image={screenshot.image}
              title={screenshot.title}
              description={screenshot.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

