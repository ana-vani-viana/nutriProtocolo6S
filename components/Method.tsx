import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ChefHat, CheckSquare } from 'lucide-react';

const Method = () => {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Proporções padronizadas por fase</h2>
          <h3 className="text-xl text-secondary font-medium">Ingredientes em quantidades exatas</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
             <MethodCard 
                icon={<Scale className="text-primary w-6 h-6" />}
                title="Balança e Precisão"
                desc="Aprenda a pesar e montar seu prato sem dúvidas. 100g de proteína é diferente de 100g de carne."
             />
             <MethodCard 
                icon={<ChefHat className="text-primary w-6 h-6" />}
                title="Plano pronto para copiar"
                desc="Sem cálculos complexos. Nós te damos as combinações, você apenas executa."
             />
             <MethodCard 
                icon={<CheckSquare className="text-primary w-6 h-6" />}
                title="Lista de Substituição"
                desc="Não gosta de frango? Saiba exatamente quanto comer de peixe ou ovo no lugar."
             />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-2xl relative"
          >
             {/* Decorative Elements */}
             <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
             
             <div className="relative z-10">
                <div className="flex justify-between items-center mb-6 border-b pb-4">
                    <span className="font-bold text-gray-600">Exemplo Almoço (Fase 1)</span>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-bold">500kcal aprox.</span>
                </div>
                
                <div className="space-y-4">
                    <IngredientRow name="Proteína Magra" amount="120g" width="w-3/4" color="bg-primary" />
                    <IngredientRow name="Carboidrato Complexo" amount="80g" width="w-1/2" color="bg-secondary" />
                    <IngredientRow name="Vegetais (Livre/Cozidos)" amount="150g" width="w-full" color="bg-green-400" />
                    <IngredientRow name="Gordura Boa" amount="1 fio" width="w-1/6" color="bg-yellow-400" />
                </div>

                <div className="mt-8 pt-6 border-t text-center">
                    <p className="text-gray-500 text-sm font-medium">Plano pronto para copiar e seguir, sem incertezas!</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MethodCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="shrink-0 bg-orange-50 p-3 rounded-lg h-fit">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-gray-800 mb-1">{title}</h4>
            <p className="text-gray-600 text-sm">{desc}</p>
        </div>
    </div>
);

const IngredientRow = ({ name, amount, width, color }: { name: string, amount: string, width: string, color: string }) => (
    <div>
        <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-700">{name}</span>
            <span className="font-bold text-gray-900">{amount}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div className={`${color} h-2.5 rounded-full ${width}`}></div>
        </div>
    </div>
);

export default Method;