import { motion } from 'framer-motion';
import { Container } from './ui/Container';

const team = [
  {
    name: 'Александр Самсонов',
    role: 'Основатель, эксперт по реструктуризации',
    experience: '20 лет опыта управления активами',
    image: '/team/member_alexander_1776692723736.png',
  },
  {
    name: 'Мария Волкова',
    role: 'Старший трекер',
    experience: 'Внедрение систем мотивации и KPI',
    image: '/team/member_maria_1776692737243.png',
  },
  {
    name: 'Дмитрий Соколов',
    role: 'Стратегический консультант, MBA',
    experience: 'Эксперт по операционной эффективности',
    image: '/team/member_dmitry_1776692754654.png',
  }
];

export function Team() {
  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Архитекторы вашего роста
          </motion.h2>
          <motion.div className="h-1 w-20 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="w-full aspect-[3/4] bg-card rounded-lg overflow-hidden mb-6 relative border border-white/5 group-hover:border-gold/30 transition-colors">
                <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-gold font-medium mb-1">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.experience}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
