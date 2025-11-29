import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Transformation = () => {
  const [view, setView] = useState<'pain' | 'solution'>('solution');

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-[100px]"></div>
         <div className="absolute bottom-10 right-10 w-64 h-64 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sua Jornada de Transformação</h2>
          <p className="text-gray-300">Veja a diferença entre tentar sozinha e seguir o método.</p>
        </div>

        {/* Toggle Switch */}
        <div className="flex justify-center mb-12">
            <div className="bg-gray-700/50 p-1 rounded-full flex relative">
                <motion.div 
                    className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full shadow-lg"
                    animate={{ x: view === 'pain' ? 0 : '100%' }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
                <button 
                    onClick={() => setView('pain')}
                    className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors w-40 ${view === 'pain' ? 'text-white' : 'text-gray-400'}`}
                >
                    Antes
                </button>
                <button 
                    onClick={() => setView('solution')}
                    className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors w-40 ${view === 'solution' ? 'text-white' : 'text-gray-400'}`}
                >
                    Depois
                </button>
            </div>
        </div>

        <div className="max-w-4xl mx-auto min-h-[300px]">
            <AnimatePresence mode="wait">
                {view === 'pain' ? (
                    <motion.div 
                        key="pain"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid md:grid-cols-2 gap-6"
                    >
                        <PainCard text="Tentou de tudo, mas nada funciona e o peso volta." />
                        <PainCard text="Não sabe o que comer e acaba pedindo delivery." />
                        <PainCard text="Sente fome o tempo todo por comer errado." />
                        <PainCard text="Desiste no meio do caminho por falta de clareza." />
                    </motion.div>
                ) : (
                    <motion.div 
                        key="solution"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid md:grid-cols-2 gap-6"
                    >
                        <SolutionCard text="Agora você segue um protocolo em gramas, com direção." />
                        <SolutionCard text="Cardápio pronto, progressivo, semana a semana." />
                        <SolutionCard text="Combinações que geram saciedade real." />
                        <SolutionCard text="Acompanhamento e fases claras para não desistir." />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

const PainCard = ({ text }: { text: string }) => (
    <div className="bg-white/5 border border-red-500/30 p-6 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors">
        <AlertCircle className="text-red-400 shrink-0 w-6 h-6 mt-1" />
        <p className="text-gray-200 text-lg leading-snug">{text}</p>
    </div>
);

const SolutionCard = ({ text }: { text: string }) => (
    <div className="bg-white/10 border border-green-500/30 p-6 rounded-2xl flex items-start gap-4 hover:bg-white/15 transition-colors shadow-lg shadow-green-900/10">
        <div className="bg-green-500/20 p-1 rounded-full">
            <CheckCircle2 className="text-green-400 shrink-0 w-6 h-6" />
        </div>
        <p className="text-white font-medium text-lg leading-snug">{text}</p>
    </div>
);

export default Transformation;