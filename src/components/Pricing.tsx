import { useTranslation } from 'react-i18next';

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

const PricingCard = ({ name, price, period, features, cta, featured = false }: PricingCardProps) => {
  return (
    <div className={`bg-surface border-2 rounded-2xl p-8 ${featured ? 'border-primary shadow-lg' : 'border-border'}`}>
      <h3 className="text-2xl font-bold text-text-primary mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-text-primary">{price}</span>
        <span className="text-text-secondary ml-2">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-3 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
        featured
          ? 'bg-primary text-white hover:bg-primary-dark'
          : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
      }`}>
        {cta}
      </button>
    </div>
  );
};

export const Pricing = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            name={t('pricing.free.name')}
            price={t('pricing.free.price')}
            period={t('pricing.free.period')}
            features={t('pricing.free.features', { returnObjects: true }) as string[]}
            cta={t('pricing.free.cta')}
          />
          <PricingCard
            name={t('pricing.pro.name')}
            price={t('pricing.pro.price')}
            period={t('pricing.pro.period')}
            features={t('pricing.pro.features', { returnObjects: true }) as string[]}
            cta={t('pricing.pro.cta')}
            featured
          />
        </div>
      </div>
    </section>
  );
};

