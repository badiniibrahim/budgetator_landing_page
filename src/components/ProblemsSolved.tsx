import { useTranslation } from 'react-i18next';

interface ProblemCardProps {
  title: string;
  solution: string;
}

const ProblemCard = ({ title, solution }: ProblemCardProps) => {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="flex items-start mb-4">
        <div className="w-2 h-2 bg-error rounded-full mt-2 mr-3 flex-shrink-0"></div>
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
      </div>
      <div className="flex items-start">
        <div className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0"></div>
        <p className="text-text-secondary">{solution}</p>
      </div>
    </div>
  );
};

export const ProblemsSolved = () => {
  const { t } = useTranslation();

  const problems = [
    {
      title: t('problemsSolved.problem1.title'),
      solution: t('problemsSolved.problem1.solution'),
    },
    {
      title: t('problemsSolved.problem2.title'),
      solution: t('problemsSolved.problem2.solution'),
    },
    {
      title: t('problemsSolved.problem3.title'),
      solution: t('problemsSolved.problem3.solution'),
    },
    {
      title: t('problemsSolved.problem4.title'),
      solution: t('problemsSolved.problem4.solution'),
    },
    {
      title: t('problemsSolved.problem5.title'),
      solution: t('problemsSolved.problem5.solution'),
    },
    {
      title: t('problemsSolved.problem6.title'),
      solution: t('problemsSolved.problem6.solution'),
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {t('problemsSolved.title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('problemsSolved.subtitle')}
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <ProblemCard
              key={index}
              title={problem.title}
              solution={problem.solution}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

