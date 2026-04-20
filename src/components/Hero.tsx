import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { Button } from './ui/Button';

export function Hero() {
  const scrollToQuiz = () => {
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-card via-background to-background pointer-events-none" />
      
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Ваш бизнес — это система или ваша <span className="text-gold">вторая смена?</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Перестаньте тушить пожары в операционке. Мы внедрим структуру, которая позволит вашему агентству расти автономно, пока вы занимаетесь стратегией или отдыхаете.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="pt-8"
          >
            <Button size="lg" variant="secondary" onClick={scrollToQuiz} className="text-lg font-semibold shadow-[0_0_20px_rgba(0,255,65,0.4)]">
              Получить аудит узких мест
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
