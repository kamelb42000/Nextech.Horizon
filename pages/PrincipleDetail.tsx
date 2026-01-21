import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Share2, AlertTriangle, Info, Check, Mail } from 'lucide-react';
import { PRINCIPLES_LIST } from '../constants';
import { PageRoute } from '../types';

const PrincipleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const principle = PRINCIPLES_LIST.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = async () => {
    if (!principle) return;
    
    const url = window.location.href;
    const subject = encodeURIComponent(`Principe Tech Fondamental : ${principle.title}`);
    const body = encodeURIComponent(`Un concept clé de l'ingénierie moderne à maîtriser :\n\n${url}`);

    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    } catch (err) {
      console.error('Erreur copie', err);
    }
  };

  if (!principle) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">Principe non trouvé</h2>
        <p className="text-slate-400 mb-8">Ce concept fondamental semble manquer à notre base de connaissances.</p>
        <button 
          onClick={() => navigate(PageRoute.PRINCIPLES)}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
        >
          Retour aux Principes
        </button>
      </div>
    );
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Avancé': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Intermédiaire': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-green-500/20 text-green-400 border-green-500/30';
    }
  };

  return (
    <article className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header Banner */}
      <div className="relative w-full bg-slate-900 border-b border-slate-800 pt-20 pb-16 px-6 mb-12">
         <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-[50%] -right-[10%] w-[60%] h-[150%] bg-indigo-900/10 rounded-full blur-[100px]"></div>
            <img 
                src={principle.image} 
                alt={principle.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
            />
         </div>
         
         <div className="max-w-4xl mx-auto relative z-10">
            <Link 
                to={PageRoute.PRINCIPLES} 
                className="inline-flex items-center text-sm font-semibold text-indigo-400 hover:text-white mb-8 transition-colors"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux Principes
            </Link>

            <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl hidden md:block">
                    <principle.icon className="w-12 h-12 text-indigo-400" />
                </div>
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getComplexityColor(principle.complexity)}`}>
                            Niveau : {principle.complexity}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                        {principle.title}
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                        {principle.description}
                    </p>
                </div>
            </div>
         </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Main Text */}
        <div className="md:col-span-8 space-y-12">
            {principle.sections.map((section, idx) => (
                <section key={idx} className="bg-slate-900/30 border border-slate-800/50 p-8 rounded-2xl hover:border-indigo-500/30 transition-colors duration-300">
                    <div className="flex items-start gap-4">
                        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-sm border border-indigo-500/20">
                            {idx + 1}
                        </span>
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-4">
                                {section.heading}
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                {section.body}
                            </p>
                        </div>
                    </div>
                </section>
            ))}
        </div>

        {/* Sidebar */}
        <div className="md:col-span-4 space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl sticky top-24">
                <h3 className="font-bold text-white mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    Points Clés
                </h3>
                <ul className="space-y-3">
                    <li className="text-sm text-slate-400 flex items-start">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        Fondamental pour l'architecture moderne
                    </li>
                    <li className="text-sm text-slate-400 flex items-start">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        Impact direct sur la qualité logicielle
                    </li>
                    <li className="text-sm text-slate-400 flex items-start">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        Standard de l'industrie en 2026
                    </li>
                </ul>

                <div className="mt-6 pt-6 border-t border-slate-800">
                    <div className="flex items-start gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                        <p className="text-xs text-yellow-200/80">
                            La maîtrise de ce principe est souvent exigée lors des entretiens techniques Senior.
                        </p>
                    </div>
                </div>
            </div>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="max-w-4xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex justify-between items-center">
         <div className="flex items-center space-x-2 text-slate-500 text-sm">
            <Info className="w-4 h-4" />
            <span>Dernière révision : Octobre 2026</span>
         </div>
         <button 
            onClick={handleShare}
            className={`flex items-center space-x-2 transition-colors ${isCopied ? 'text-green-400' : 'text-indigo-400 hover:text-white'}`}
         >
            {isCopied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
            <span className="text-sm font-medium">{isCopied ? 'Lien copié' : 'Partager par mail'}</span>
         </button>
      </div>
    </article>
  );
};

export default PrincipleDetail;