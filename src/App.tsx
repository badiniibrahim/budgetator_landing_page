import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { ProblemsSolved } from './components/ProblemsSolved';
import { Security } from './components/Security';
import { Testimonials } from './components/Testimonials';
import { AppScreenshots } from './components/AppScreenshots';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import './i18n';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AppScreenshots />
        <ProblemsSolved />
        <Security />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
