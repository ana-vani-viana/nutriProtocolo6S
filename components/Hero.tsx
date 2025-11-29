import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Salad, Scale } from 'lucide-react';

const Hero = () => {
  const scrollToMethod = () => {
    const element = document.getElementById('schedule');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-white to-orange-50/30 pt-10 pb-20 lg:py-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center lg:text-left"
        >
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <CheckCircle size={12} /> Nutricionista responsável
            </span>
            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <Scale size={12} /> Plano em gramas
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6">
            Transforme seu corpo em <span className="text-primary">6 semanas!</span>
          </h1>
          
          <h2 className="text-lg lg:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
            Saiba como montar pratos perfeitos, semana a semana, usando combinações em gramas, porções exatas e refeições prontas para copiar.
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToOffer}
              className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-primary/30 relative overflow-hidden group"
            >
              <span className="relative z-10">Começar minha transformação</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMethod}
              className="border-2 border-secondary text-secondary px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary/5 transition-colors"
            >
              Entender o método
            </motion.button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex justify-center"
        >
            <div className="relative w-full max-w-md aspect-square">
                {/* Abstract shapes background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
                
                <div className="bg-white p-4 rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img 
                        src="https://picsum.photos/600/600?random=1" 
                        alt="Prato saudável e equilibrado" 
                        className="rounded-2xl w-full h-full object-cover"
                    />
                     <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                        <div className="bg-green-100 p-2 rounded-full text-green-600">
                            <Salad size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Cardápio</p>
                            <p className="font-bold text-gray-800">100% Planejado</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;