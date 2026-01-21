import React from 'react';
import { Calendar, RefreshCw, Rss, ArrowRight, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INNOVATION_NEWS } from '../constants';
import { PageRoute } from '../types';

const Watch: React.FC = () => {
  return (
    <div className="py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-800 pb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-4">Veille & Innovation</h1>
          <p className="text-slate-400 max-w-xl">
            Le radar des signaux faibles. Ce qui se passe dans les laboratoires de R&D aujourd'hui sera votre standard de demain.
          </p>
        </div>
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <span className="flex items-center text-xs text-green-400 bg-green-900/20 px-3 py-1 rounded-full border border-green-900/50 font-mono">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            LIVE FEED :: CONNECTED
          </span>
          <button className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors">
            <Rss className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main News Feed */}
        <div className="lg:col-span-2 space-y-6">
          {INNOVATION_NEWS.map((news) => (
            <Link 
              to={`${PageRoute.WATCH}/${news.id}`} 
              key={news.id} 
              className="group block bg-slate-900/20 border border-slate-800 p-6 rounded-xl hover:bg-slate-900/40 hover:border-green-500/30 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                 <div className="flex items-center text-xs text-green-500 font-mono uppercase tracking-wider">
                    <Calendar className="w-3 h-3 mr-2" />
                    {news.date}
                 </div>
                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    news.impactLevel === 'Critique' ? 'text-red-400 border-red-900 bg-red-900/20' : 
                    news.impactLevel === 'Élevé' ? 'text-orange-400 border-orange-900 bg-orange-900/20' :
                    'text-green-400 border-green-900 bg-green-900/20'
                 }`}>
                    IMPACT {news.impactLevel}
                 </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors flex items-center">
                {news.title}
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm mb-4">
                {news.snippet}
              </p>

              <div className="flex items-center text-xs text-slate-500 font-mono">
                 <Radio className="w-3 h-3 mr-2" />
                 SOURCE: {news.source}
              </div>
            </Link>
          ))}
          
          <button className="w-full py-4 mt-8 flex items-center justify-center text-slate-400 hover:text-white border border-dashed border-slate-700 hover:border-green-500/50 rounded-xl transition-all font-mono text-sm group">
            <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-700" /> 
            INITIALISER LE SCAN DE NOUVEAUX SIGNAUX...
          </button>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-gradient-to-br from-indigo-900/10 to-purple-900/10 p-6 rounded-2xl border border-indigo-500/20 backdrop-blur-sm">
            <h4 className="font-bold text-white mb-6 flex items-center">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
                Timeline Prospective
            </h4>
            <div className="relative border-l border-indigo-500/20 ml-3 space-y-8 pl-6 py-2">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 bg-slate-900 border-2 border-cyan-500 rounded-full"></div>
                <span className="block text-xs text-cyan-400 font-bold uppercase mb-1 font-mono">2027</span>
                <p className="text-sm text-slate-300 leading-snug">Généralisation des assistants de code autonomes de niveau 4.</p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 bg-slate-900 border-2 border-purple-500 rounded-full"></div>
                <span className="block text-xs text-purple-400 font-bold uppercase mb-1 font-mono">2029</span>
                <p className="text-sm text-slate-300 leading-snug">Fin du concept de "mot de passe" pour l'authentification grand public.</p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 bg-slate-900 border-2 border-pink-500 rounded-full"></div>
                <span className="block text-xs text-pink-400 font-bold uppercase mb-1 font-mono">2030</span>
                <p className="text-sm text-slate-300 leading-snug">Le stockage ADN devient viable pour l'archivage froid.</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
            <h4 className="font-bold text-white mb-4 text-sm uppercase text-slate-500 tracking-wider">Sujets Chauds</h4>
            <div className="flex flex-wrap gap-2">
                {['Computique Quantique', 'WebAssembly', 'Edge AI', 'Souveraineté Numérique', 'Rust'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded border border-slate-700 cursor-pointer transition-colors">
                        #{tag}
                    </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;