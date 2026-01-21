import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Article, PageRoute } from '../types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="group relative bg-slate-900/40 border border-slate-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:-translate-y-1">
      {/* Image Overlay */}
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
        />
        <div className="absolute top-4 left-4 z-20">
          <article.icon className="w-8 h-8 text-cyan-400 drop-shadow-lg" />
        </div>
      </div>

      <div className="p-6 relative z-20 -mt-10">
        <div className="flex flex-wrap gap-2 mb-3">
          {article.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {article.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {article.summary}
        </p>

        <div className="flex items-center justify-between border-t border-slate-800 pt-4">
          <Link 
            to={`${PageRoute.PHENOMENA}/${article.id}`}
            className="flex items-center text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Lire l'article <ArrowUpRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;