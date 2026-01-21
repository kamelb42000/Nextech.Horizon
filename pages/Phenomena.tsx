import React from 'react';
import { PHENOMENA_ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';

const Phenomena: React.FC = () => {
  return (
    <div className="py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Phénomènes <span className="text-cyan-400">Technologiques</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
          Décryptage des tendances lourdes qui redéfinissent notre rapport au numérique. 
          De l'IA générative aux enjeux climatiques du cloud.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PHENOMENA_ARTICLES.map((article, index) => (
          <div key={article.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
      
      <div className="mt-20 p-8 border border-slate-800 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950">
        <h3 className="text-2xl font-bold text-white mb-4">Pourquoi ces phénomènes ?</h3>
        <p className="text-slate-400 mb-4">
          Nous ne sélectionnons pas le "buzz" du moment. Chaque sujet traité ici a démontré sa capacité à transformer durablement l'industrie sur un horizon de 5 à 10 ans.
        </p>
        <div className="flex flex-wrap gap-2">
           <span className="px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-full">Impact Industriel</span>
           <span className="px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-full">Maturité Technologique</span>
           <span className="px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-full">Adoption Globale</span>
        </div>
      </div>
    </div>
  );
};

export default Phenomena;