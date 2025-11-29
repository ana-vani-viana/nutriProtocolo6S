import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const Offer = () => {
    const scrollToMethod = () => {
        const element = document.getElementById('schedule');
        element?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <section id="offer" className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        
        <div className="max-w-4xl mx-auto">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            >
                <div className="bg-secondary p-4 text-center">
                    <p className="text-white font-bold tracking-widest text-sm uppercase">Oferta por tempo limitado</p>
                </div>
                
                <div className="grid md:grid-cols-2">
                    <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-100">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Protocolo de Emagrecimento 6 Semanas</h2>
                        <p className="text-gray-500 mb-8">O método completo para transformar seu corpo com saúde e precisão.</p>
                        
                        <ul className="space-y-4 mb-8">
                            <FeatureItem text="Cardápios Semanais Detalhados" />
                            <FeatureItem text="Lista de Compras Pronta" />
                            <FeatureItem text="Guia de Substituições" />
                            <FeatureItem text="Acesso Vitalício" />
                            <FeatureItem text="Suporte por E-mail" />
                        </ul>

                        <button 
                            onClick={scrollToMethod}
                            className="text-secondary font-semibold hover:text-primary transition-colors flex items-center gap-2 text-sm"
                        >
                            Quero entender o método antes <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="p-8 md:p-12 bg-gray-50 flex flex-col justify-center items-center text-center">
                        <p className="text-gray-500 line-through mb-2 text-lg">de R$ 297,00</p>
                        <div className="flex items-start justify-center gap-1 mb-6">
                            <span className="text-2xl text-gray-800 font-bold mt-2">12x de</span>
                            <span className="text-6xl text-primary font-bold">R$ 19</span>
                            <span className="text-2xl text-gray-800 font-bold mt-2">,90</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-8">ou R$ 197,00 à vista</p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-xl shadow-lg shadow-primary/30 mb-4 animate-pulse hover:animate-none"
                        >
                            Começar minha transformação
                        </motion.button>

                        <div className="flex items-center justify-center gap-2">
                             <img src="https://img.icons8.com/color/48/guarantee.png" alt="Garantia" className="w-6 h-6" />
                             <span className="text-xs font-semibold text-gray-600">Garantia incondicional de 7 dias</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ text }: { text: string }) => (
    <li className="flex items-center gap-3">
        <div className="bg-green-100 p-1 rounded-full shrink-0">
            <Check size={14} className="text-green-600" />
        </div>
        <span className="text-gray-700 font-medium">{text}</span>
    </li>
);

export default Offer;