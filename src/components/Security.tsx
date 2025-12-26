import { useTranslation } from 'react-i18next';

export const Security = () => {
  const { t } = useTranslation();

  return (
    <section id="security" className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {t('security.title')}
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            {t('security.subtitle')}
          </p>
          <p className="text-text-secondary leading-relaxed">
            {t('security.description')}
          </p>
        </div>
      </div>
    </section>
  );
};

