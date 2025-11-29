import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "O protocolo serve para quem tem restrições alimentares?",
      answer: "O protocolo é base. Fornecemos um guia de substituições completo para que você possa adaptar proteínas, carboidratos e vegetais conforme suas necessidades ou restrições (como lactose e glúten)."
    },
    {
      question: "Preciso cozinhar todos os dias?",
      answer: "Não! O método ensina o 'Meal Prep' (preparação antecipada). Você cozinha 1 ou 2 vezes na semana e tem refeições prontas para todos os dias, seguindo o plano."
    },
    {
      question: "Terei acesso a uma nutricionista?",
      answer: "Este é um produto digital com método fechado. Você terá acesso ao protocolo criado pela nutricionista, mas não inclui consultas individuais personalizadas."
    },
    {
      question: "Por quanto tempo tenho acesso?",
      answer: "O acesso ao material é vitalício. Você pode baixar os PDFs, salvar e usar quantas vezes quiser, inclusive refazer o ciclo de 6 semanas no futuro."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Perguntas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition-colors text-left"
              >
                <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                <ChevronDown 
                    className={`text-gray-400 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden bg-gray-50"
                  >
                    <div className="p-5 text-gray-600 border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;