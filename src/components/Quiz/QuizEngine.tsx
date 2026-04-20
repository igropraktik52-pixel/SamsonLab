import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { questions, statuses } from './questions';

export function QuizEngine() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{questionId: string; optionIndex: number}[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectOption = (optionIndex: number) => {
    const newAnswers = [...answers, { questionId: questions[currentStep].id, optionIndex }];
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  // Compute results
  let finalStatusKey: keyof typeof statuses | null = null;
  let problematicLinks: string[] = [];

  if (isFinished) {
    const statusCounts: Record<string, number> = { illusion: 0, founder_trap: 0, conflict: 0 };
    
    answers.forEach(ans => {
      const q = questions.find(q => q.id === ans.questionId);
      if (q) {
        const option = q.options[ans.optionIndex];
        if (option.severity > 0) {
          problematicLinks.push(q.linkId);
          if (option.statusKey && option.statusKey !== 'null') {
            statusCounts[option.statusKey as string] = (statusCounts[option.statusKey as string] || 0) + 1;
          }
        }
      }
    });

    const maxStatus = Object.keys(statusCounts).reduce((a, b) => statusCounts[a] > statusCounts[b] ? a : b);
    finalStatusKey = (statusCounts[maxStatus] > 0 ? maxStatus : 'illusion') as keyof typeof statuses;
    
    if (problematicLinks.length === 0) {
        problematicLinks.push("Оптимизация процессов (Связь 2 -> 6)");
    }
  }

  return (
    <section id="quiz" className="py-24 bg-card/50 relative overflow-hidden">
      <Container className="max-w-3xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Аудит узких мест</h2>
          <p className="text-gray-400">Пройдите быструю диагностику для выявления разрывов в вашей бизнес-модели</p>
        </div>

        <div className="bg-background border border-white/5 rounded-2xl p-8 min-h-[400px] flex flex-col justify-center shadow-xl">
          <AnimatePresence mode="wait">
            {!isFinished && (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                  <span>Вопрос {currentStep + 1} из {questions.length}</span>
                  <div className="flex space-x-1">
                    {questions.map((_, i) => (
                      <div key={i} className={`h-1 rounded-full w-8 ${i <= currentStep ? 'bg-gold' : 'bg-gray-800'}`} />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-medium leading-relaxed">
                  {questions[currentStep].question}
                </h3>

                <div className="space-y-4">
                  {questions[currentStep].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      className="w-full text-left p-5 rounded-lg border border-white/10 hover:border-gold hover:bg-gold/5 transition-all outline-none"
                    >
                      <span className="text-gray-300">{option.text}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {isFinished && finalStatusKey && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="inline-flex items-center justify-center p-4 bg-red-500/10 rounded-full mb-4">
                  <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2">{statuses[finalStatusKey].title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  {statuses[finalStatusKey].desc}
                </p>

                <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-lg mb-8 text-left">
                  <p className="text-white font-medium mb-3">Ослабленные связи в системе (<span className="text-red-400 font-bold">{problematicLinks.length}</span>):</p>
                  <ul className="space-y-3">
                    {problematicLinks.map((link, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                        {link} 
                        {i === 0 && <span className="text-xs ml-auto px-2 py-1 bg-red-500/20 text-red-400 rounded-full">наиболее уязвима</span>}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card p-8 border border-white/10 mt-6 pt-8 text-left rounded-lg shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neon/10 blur-3xl rounded-full" />
                  <p className="text-gray-300 relative z-10 font-medium mb-6 leading-relaxed">
                    Ваш результат показал разрыв в <span className="text-neon font-bold">"{problematicLinks[0]}"</span>. Это точка, где вы теряете 30-50% эффективности. Мы не будем рисовать вам новые красивые презентации — мы перестроим связи в вашей Конфайнмент-модели, чтобы система стала автономной. Возможен кратный рост при устранении данного узкого места. Запишитесь на разбор.
                  </p>
                  <Button size="lg" variant="secondary" className="w-full text-lg shadow-[0_0_15px_rgba(0,255,65,0.2)]" onClick={() => {
                     document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
                    Записаться на разбор
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
