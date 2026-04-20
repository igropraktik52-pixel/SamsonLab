import { Container } from './ui/Container';
import { Button } from './ui/Button';

export function ContactForm() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      
      <Container className="relative z-10">
        <div className="max-w-2xl mx-auto bg-card border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mb-4">Готовы сделать бизнес автономным?</h2>
            <p className="text-gray-400">Оставьте заявку на персональный аудит узких мест вашей бизнес-модели.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Имя</label>
              <input
                type="text"
                id="name"
                className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                placeholder="Как к вам обращаться?"
              />
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Телефон</label>
              <input
                type="tel"
                id="phone"
                className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                placeholder="+7 (___) ___-__-__"
              />
            </div>

            <div>
              <label htmlFor="revenue" className="block text-sm font-medium text-gray-300 mb-2">Текущая выручка в год ($)</label>
              <select
                id="revenue"
                defaultValue=""
                className="w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors appearance-none"
              >
                <option value="" disabled>Выберите диапазон...</option>
                <option value="300k-500k">300k - 500k</option>
                <option value="500k-1M">500k - 1M</option>
                <option value="1M-3M">1M - 3M</option>
                <option value="3M+">Выше 3M</option>
              </select>
            </div>

            <Button type="submit" size="lg" className="w-full text-lg mt-8">
              Получить диагностику
            </Button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Мы перезвоним в течение 5 минут, чтобы назначить время диагностики
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
