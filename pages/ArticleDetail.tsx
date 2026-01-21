import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Tag, Check, Mail } from 'lucide-react';
import { PHENOMENA_ARTICLES } from '../constants';
import { PageRoute } from '../types';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const article = PHENOMENA_ARTICLES.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = async () => {
    if (!article) return;
    
    const url = window.location.href;
    const subject = encodeURIComponent(`À lire sur NexTech Horizon : ${article.title}`);
    const body = encodeURIComponent(`J'ai trouvé cet article intéressant sur l'avenir de la tech :\n\n${url}`);

    // Copie dans le presse-papier
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
      
      // Ouverture du client mail
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    } catch (err) {
      console.error('Erreur lors de la copie', err);
    }
  };

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">Article non trouvé</h2>
        <p className="text-slate-400 mb-8">Le contenu que vous recherchez semble avoir disparu dans le cyberespace.</p>
        <button 
          onClick={() => navigate(PageRoute.PHENOMENA)}
          className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors"
        >
          Retour aux Phénomènes
        </button>
      </div>
    );
  }

  return (
    <article className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Hero Header */}
      <div className="relative w-full h-[60vh] md:h-[70vh] mb-12 rounded-3xl overflow-hidden mt-4 shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10" />
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-20 max-w-5xl">
          <Link 
            to={PageRoute.PHENOMENA} 
            className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux Phénomènes
          </Link>
          
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              {article.category}
            </span>
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-white/10 text-slate-200 border border-white/10 rounded-full text-xs backdrop-blur-md">
                #{tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            {article.title}
          </h1>
          
          <div className="flex items-center text-slate-300 text-sm font-medium space-x-6">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-slate-400" />
              Lecture : 5 min
            </div>
            <div className="flex items-center">
              <span className="w-1 h-1 bg-slate-500 rounded-full mr-2"></span>
              Publié le 14 Oct 2026
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light mb-16 border-l-4 border-cyan-500 pl-6 italic">
          {article.summary}
        </p>

        <div className="space-y-16">
          {article.sections?.map((section, idx) => (
            <section key={idx} className="group">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 group-hover:text-cyan-400 transition-colors">
                {section.heading}
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed text-justify">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-20 pt-10 border-t border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="text-slate-500 text-sm">Partager cette analyse :</span>
            <button 
              onClick={handleShare}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                isCopied 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {isCopied ? <Check className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
              <span className="text-sm font-medium">
                {isCopied ? 'Lien copié & Mail ouvert' : 'Par Mail'}
              </span>
            </button>
          </div>
          <Link 
            to={PageRoute.PHENOMENA}
            className="px-6 py-3 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
          >
            Lire d'autres articles
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ArticleDetail;