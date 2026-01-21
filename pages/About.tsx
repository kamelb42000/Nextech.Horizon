import React from 'react';
import { Target, Eye, MessageSquare, ArrowUpRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="py-16 max-w-4xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-extrabold text-white mb-8 tracking-tight">
          Manifeste <span className="text-cyan-400">NexTech</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          Nous sommes à l'aube d'une renaissance technologique. Notre mission est de fournir la carte et la boussole pour naviguer dans ce nouveau monde.
        </p>
      </div>

      <div className="grid gap-12 mb-20">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="p-4 bg-cyan-500/10 rounded-xl shrink-0">
            <Target className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Notre Mission</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Vulgariser sans simplifier. Nous croyons que la technologie la plus complexe peut être expliquée clairement. Nous décortiquons les abstractions pour révéler les mécanismes concrets qui font tourner le monde numérique.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="p-4 bg-purple-500/10 rounded-xl shrink-0">
            <Eye className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Vision 2030</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Nous envisageons un futur où la technologie est invisible, éthique et omniprésente. Une ère où l'ingénierie logicielle se concentre sur l'impact humain plutôt que sur la maintenance de systèmes obsolètes.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="p-4 bg-pink-500/10 rounded-xl shrink-0">
            <MessageSquare className="w-8 h-8 text-pink-400" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Ligne Éditoriale</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Pas de bruit, que du signal. Nous refusons le journalisme technologique sensationnaliste. Nos analyses sont basées sur des données, des revues de code et des entretiens avec les architectes qui construisent l'infrastructure de demain.
            </p>
          </div>
        </div>
      </div>
      
      {/* Partner Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h4 className="text-lg font-bold text-white mb-2">Partenaire Technologique</h4>
          <p className="text-slate-400 text-sm max-w-lg">
            Ce site est propulsé par l'expertise technique de BS Technologie. Spécialistes du développement logiciel sur mesure pour répondre aux besoins clients complexes.
          </p>
        </div>
        <a 
          href="https://www.bs-technologie.fr/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="shrink-0 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg transition-colors flex items-center shadow-lg shadow-cyan-900/20"
        >
          Visiter BS Technologie <ArrowUpRight className="ml-2 w-4 h-4" />
        </a>
      </div>

      <div className="mt-20 pt-10 border-t border-slate-800 text-center">
        <p className="text-slate-500 italic">
          "La meilleure façon de prédire l'avenir est de l'inventer." — Alan Kay
        </p>
      </div>
    </div>
  );
};

export default About;