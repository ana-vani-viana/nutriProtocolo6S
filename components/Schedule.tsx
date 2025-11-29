import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingDown, Leaf, Target } from 'lucide-react';

const Schedule = () => {
  const steps = [
    {
      weeks: 'Semanas 1–2',
      title: 'Organização e Saciedade',
      desc: 'Objetivo: organizar prato, educar porções e saciedade.',
      icon: <Target className="w-8 h-8 text-white" />,
      color: 'bg-secondary'
    },
    {
      weeks: 'Semanas 3–4',
      title: 'Ajuste de Macronutrientes',
      desc: 'Aumenta vegetais, reduz leve o carbo, mantém proteína.',
      icon: <Leaf className="w-8 h-8 text-white" />,
      color: 'bg-primary'
    },
    {
      weeks: 'Semanas 5–6',
      title: 'Otimização Final',
      desc: 'Corte inteligente de carbo e gordura extra, foco em volume de vegetais.',
      icon: <TrendingDown className="w-8 h-8 text-white" />,
      color: 'bg-secondary'
    }
  ];

  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-secondary/10 rounded-full mb-4">
            <Calendar className="text-secondary w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Cronograma de 6 Semanas</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Passo a passo para você não precisar penar no que comer. Cada semana possui um método específico.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-100 -z-10 transform -translate-y-1/2"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col items-center text-center relative hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md rotate-3`}>
                {step.icon}
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">{step.weeks}</span>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;