import { useTranslation } from 'react-i18next';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
}

const TestimonialCard = ({ name, role, text }: TestimonialCardProps) => {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold mr-4">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-text-primary">{name}</h4>
          <p className="text-sm text-text-secondary">{role}</p>
        </div>
      </div>
      <p className="text-text-secondary italic">"{text}"</p>
    </div>
  );
};

export const Testimonials = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: t('testimonials.testimonial1.name'),
      role: t('testimonials.testimonial1.role'),
      text: t('testimonials.testimonial1.text'),
    },
    {
      name: t('testimonials.testimonial2.name'),
      role: t('testimonials.testimonial2.role'),
      text: t('testimonials.testimonial2.text'),
    },
    {
      name: t('testimonials.testimonial3.name'),
      role: t('testimonials.testimonial3.role'),
      text: t('testimonials.testimonial3.text'),
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {t('testimonials.title')}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              text={testimonial.text}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

