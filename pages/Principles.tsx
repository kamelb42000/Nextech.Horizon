import React from 'react';
import { Link } from 'react-router-dom';
import { PRINCIPLES_LIST } from '../constants';
import { PageRoute } from '../types';

const Principles: React.FC = () => {
  return (
    <div className="py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Les Grands <span className="text-purple-400">Principes</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          Au-delà des outils, ce sont les paradigmes qui comptent. 
          Exploration des piliers fondamentaux de l'ingénierie moderne.
        </p>
      </div>

      <div className="space-y-6">
        {PRINCIPLES_LIST.map((principle, index) => {
          return (
            <Link 
              key={principle.id}
              to={`${PageRoute.PRINCIPLES}/${principle.id}`} 
              className="group block relative bg-slate-900/40 border border-slate-800 hover:border-purple-500/40 p-8 rounded-2xl transition-all hover:bg-slate-900/60"
            >
              <div className="flex flex-col md:flex-row gap-6 md:items-center">
                <div className="shrink-0 p-4 bg-slate-950 rounded-xl border border-slate-800 group-hover:border-purple-500/30 transition-colors">
                  <principle.icon className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {principle.title}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded border ${
                      principle.complexity === 'Avancé' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                      principle.complexity === 'Intermédiaire' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' :
                      'border-green-500/30 text-green-400 bg-green-500/10'
                    }`}>
                      {principle.complexity}
                    </span>
                  </div>
                  <p className="text-slate-400 leading-relaxed text-lg group-hover:text-slate-300 transition-colors">
                    {principle.description}
                  </p>
                </div>

                <div className="shrink-0 self-start md:self-center mt-4 md:mt-0">
                   <span className="text-sm font-medium text-slate-500 group-hover:text-white transition-colors border-b border-transparent group-hover:border-white pb-0.5">
                     Approfondir
                   </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Principles;