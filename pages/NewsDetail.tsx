import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Radio, Activity, Globe, Check, Mail } from 'lucide-react';
import { INNOVATION_NEWS } from '../constants';
import { PageRoute } from '../types';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const newsItem = INNOVATION_NEWS.find(n => n.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = async () => {
    if (!newsItem) return;
    
    const url = window.location.href;
    const subject = encodeURIComponent(`Veille Tech : ${newsItem.title}`);
    const body = encodeURIComponent(`Signal faible détecté sur NexTech Horizon :\n\n${url}`);

    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    } catch (err) {
      console.error('Erreur copie', err);
    }
  };

  if (!newsItem) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">Signal perdu</h2>
        <p className="text-slate-400 mb-8">Cette information n'est plus disponible sur le radar.</p>
        <button 
          onClick={() => navigate(PageRoute.WATCH)}
          className="px-6 py-3 bg-green-900/40 hover:bg-green-900/60 text-green-400 border border-green-500/50 rounded-lg transition-colors font-mono"
        >
          Retour au Radar
        </button>
      </div>
    );
  }

  const getImpactColor = (level: string) => {
    switch (level) {
      case 'Critique': return 'text-red-500 border-red-500/50 bg-red-950/30';
      case 'Élevé': return 'text-orange-500 border-orange-500/50 bg-orange-950/30';
      default: return 'text-green-500 border-green-500/50 bg-green-950/30';
    }
  };

  return (
    <article className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="max-w-4xl mx-auto px-6 pt-12">
        
        {/* Navigation */}
        <Link 
            to={PageRoute.WATCH} 
            className="inline-flex items-center text-sm font-mono text-green-500/80 hover:text-green-400 mb-8 transition-colors"
        >
            <ArrowLeft className="w-4 h-4 mr-2" /> REVENIR AU FLUX
        </Link>

        {/* Header 'Terminal' Style */}
        <div className="border-l-2 border-green-500/30 pl-6 mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-mono uppercase tracking-widest text-slate-500">
                <span className="flex items-center text-green-400">
                    <Radio className="w-3 h-3 mr-1 animate-pulse" /> SIGNAL REÇU LE {newsItem.date}
                </span>
                <span>//</span>
                <span>SOURCE: {newsItem.source}</span>
                <span>//</span>
                <span className={`px-2 py-0.5 border rounded ${getImpactColor(newsItem.impactLevel)}`}>
                    IMPACT: {newsItem.impactLevel}
                </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight font-sans">
                {newsItem.title}
            </h1>
            
            <p className="text-xl text-slate-300 font-light leading-relaxed">
                {newsItem.snippet}
            </p>
        </div>

        {/* Main Image */}
        <div className="w-full h-64 md:h-96 rounded-xl overflow-hidden mb-12 border border-slate-800 relative group">
            <div className="absolute inset-0 bg-green-500/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500"></div>
            <img 
                src={newsItem.image} 
                alt={newsItem.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
            />
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20"></div>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-8 space-y-10">
                {newsItem.content.map((section, idx) => (
                    <section key={idx}>
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                           <span className="w-2 h-2 bg-green-500 mr-3"></span>
                           {section.heading}
                        </h2>
                        <p className="text-lg text-slate-400 leading-relaxed text-justify border-l border-slate-800 pl-4 ml-1">
                            {section.body}
                        </p>
                    </section>
                ))}
            </div>

            {/* Sidebar Metadata */}
            <div className="md:col-span-4 space-y-6">
                <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                        Métadonnées
                    </h3>
                    <ul className="space-y-4 font-mono text-sm">
                        <li className="flex justify-between">
                            <span className="text-slate-500">Catégorie</span>
                            <span className="text-green-400">{newsItem.category}</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="text-slate-500">Fiabilité</span>
                            <span className="text-white">A1 (Confirmé)</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="text-slate-500">Région</span>
                            <span className="text-white">Global / USA</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800">
                     <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                        Contexte
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                        Cette innovation s'inscrit dans la tendance de fond "Post-Silicon Computing" identifiée dans notre rapport trimestriel Q3-2026.
                    </p>
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex justify-between items-center">
            <button className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors">
                <Activity className="w-4 h-4" />
                <span className="text-sm">Suivre ce signal</span>
            </button>
            <button 
                onClick={handleShare}
                className={`flex items-center space-x-2 transition-colors ${
                  isCopied ? 'text-green-400' : 'text-green-500 hover:text-green-400'
                }`}
            >
                {isCopied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                <span className="text-sm font-mono uppercase">
                  {isCopied ? 'Lien copié' : 'Transmettre par mail'}
                </span>
            </button>
        </div>

      </div>
    </article>
  );
};

export default NewsDetail;