import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: 'Раньше я боялся уйти в отпуск даже на 3 дня. После работы с Лабораторией команда сама закрыла квартальный план, пока я был в горах.',
    author: 'CEO Маркетингового агентства',
    revenue: '$1.2M/год',
  },
  {
    text: 'Мы получили не отчеты, которые пылятся на полке, а работающие инструменты. Выручка выросла на 40% за 4 месяца без моего участия в продажах.',
    author: 'Основатель IT-бутика',
    revenue: '$800k/год',
  },
  {
    text: 'Помогли увидеть "туннельное мышление" и перестроить структуру так, что я наконец-то занялся развитием продукта, а не правками макетов.',
    author: 'Владелец Production-студии',
    revenue: '$2.5M/год',
  }
];

export function Testimonials() {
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
            Результаты говорят за себя
          </motion.h2>
          <motion.div className="h-1 w-20 bg-neon mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-background border border-white/5 p-8 rounded-lg relative hover:border-neon/30 transition-colors"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-white/5" />
              <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-bold text-white font-serif">{testimonial.author}</p>
                <p className="text-neon text-sm">{testimonial.revenue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
