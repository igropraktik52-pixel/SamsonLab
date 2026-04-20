import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { Settings, TrendingUp, User } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'Систематизация и оргструктура',
    description: 'Переход от «ручного управления» к четким регламентам и автономной команде. Создание фундамента для масштабирования.',
  },
  {
    icon: TrendingUp,
    title: 'Трекинг масштабирования до $3M',
    description: 'Сопровождение внедрения изменений, контроль KPI и data-driven подход к росту выручки.',
  },
  {
    icon: User,
    title: 'Личная стратегия владельца',
    description: 'Выход из операционного хаоса, проработка психологических блоков роста и возвращение личного ресурса.',
  }
];

export function Services() {
  return (
    <section className="py-24 bg-card/30">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Решения для автономного роста
          </motion.h2>
          <motion.div className="h-1 w-20 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-card hover:bg-card-hover border border-white/5 p-8 rounded-lg transition-colors group"
            >
              <div className="h-14 w-14 bg-background rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-neon" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
