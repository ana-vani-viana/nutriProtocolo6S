import React from 'react';
import { motion } from 'framer-motion';
import { Star, FileCheck, Award, Users, Scale } from 'lucide-react';

const SocialProof = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            <BenefitBadge icon={<FileCheck />} text="Lista de compras pronta" />
            <BenefitBadge icon={<Scale />} text="Receitas em gramas" />
            <BenefitBadge icon={<Award />} text="Método validado" />
            <BenefitBadge icon={<Users />} text="Comunidade ativa" />
        </div>

        {/* Nutritionist Bio */}
        <div className="bg-secondary/5 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 mb-20">
            <div className="w-48 h-48 shrink-0 relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl transform translate-x-2 translate-y-2"></div>
                <img 
                    src="https://picsum.photos/300/300?grayscale" 
                    alt="Nutricionista" 
                    className="w-full h-full object-cover rounded-full border-4 border-white shadow-xl relative z-10"
                />
            </div>
            <div className="text-center md:text-left">
                <span className="text-primary font-bold tracking-wider uppercase text-sm">A Especialista</span>
                <h3 className="text-3xl font-bold text-gray-800 mb-4 mt-2">Dra. Nutricionista Responsável</h3>
                <p className="text-gray-600 mb-6 max-w-xl">
                    Nutricionista clínica com mais de 10 anos de experiência em emagrecimento sustentável. Especialista em nutrição comportamental e reeducação alimentar, desenvolveu este protocolo para acabar com o "efeito sanfona" através da precisão nutricional, sem terrorismos.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-secondary shadow-sm">CRN-3 12345</span>
                    <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-secondary shadow-sm">Pós-graduada em Nutrição Esportiva</span>
                </div>
            </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-800">Histórias de quem já transformou</h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
            <TestimonialCard 
                name="Ana Clara" 
                text="Segui o protocolo risca e perdi 4kg nas primeiras 2 semanas. O melhor é não ter que pensar no que cozinhar."
                loss="-6kg em 6 semanas"
            />
            <TestimonialCard 
                name="Mariana Souza" 
                text="Achei que ia passar fome pesando a comida, mas na verdade eu comia menos do que precisava. Método incrível!"
                loss="-5.2kg em 6 semanas"
            />
             <TestimonialCard 
                name="Fernanda Lima" 
                text="A lista de compras facilita demais a vida. Domingo eu organizo, na semana eu só executo."
                loss="-4.5kg em 6 semanas"
            />
        </div>

      </div>
    </section>
  );
};

const BenefitBadge = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-surface rounded-xl text-center hover:bg-white hover:shadow-lg transition-all">
        <div className="text-primary mb-2 [&>svg]:w-6 [&>svg]:h-6">{icon}</div>
        <span className="font-semibold text-gray-700 text-sm md:text-base">{text}</span>
    </div>
);

const TestimonialCard = ({ name, text, loss }: { name: string, text: string, loss: string }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 max-w-sm flex-1 min-w-[300px]"
    >
        <div className="flex gap-1 text-yellow-400 mb-3">
            {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
        </div>
        <p className="text-gray-600 mb-6 italic">"{text}"</p>
        <div className="flex items-center justify-between border-t pt-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                    <img src={`https://picsum.photos/seed/${name}/100/100`} alt={name} className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-gray-800 text-sm">{name}</span>
            </div>
            <span className="text-xs font-bold text-white bg-primary px-2 py-1 rounded">{loss}</span>
        </div>
    </motion.div>
);

export default SocialProof;