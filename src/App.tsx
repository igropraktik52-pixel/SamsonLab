import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { QuizEngine } from './components/Quiz/QuizEngine';
import { ContactForm } from './components/ContactForm';

function App() {
  return (
    <div className="bg-background min-h-screen text-gray-200 selection:bg-gold/30 selection:text-white">
      <Hero />
      <Services />
      <QuizEngine />
      <Team />
      <Testimonials />
      <div id="contact">
        <ContactForm />
      </div>
      
      <footer className="py-8 bg-card border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Лаборатория Самсона. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default App;
