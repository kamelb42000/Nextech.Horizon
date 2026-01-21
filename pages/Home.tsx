import React, { useState } from 'react';
import { ArrowRight, Globe, Shield, Zap, TrendingUp, Loader2, CheckCircle, Send } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { PageRoute } from '../types';
import { PHENOMENA_ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';

const Home: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscriptionStatus, setSubscriptionStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscriptionStatus('loading');

    // SIMULATION DE L'AUTOMATISATION D'ENVOI D'EMAIL
    // Dans un environnement de production, ce code serait remplacé par un appel API réel
    // vers un service comme EmailJS, SendGrid, ou un backend dédié.
    setTimeout(() => {
      console.group('🚀 AUTOMATISATION NEXTECH - NOUVEL ABONNÉ');
      console.log(`De: Système d'inscription Web`);
      console.log(`À: Contact@bs-technologie.fr`);
      console.log(`Sujet: Demande d'abonnement Newsletter`);
      console.log(`Corps: L'utilisateur avec l'email "${email}" souhaite s'abonner au flux de veille NexTech Horizon.`);
      console.log(`Timestamp: ${new Date().toISOString()}`);
      console.groupEnd();

      setSubscriptionStatus('success');
      setEmail('');
      
      // Reset le status après quelques secondes pour permettre une nouvelle inscription si besoin
      setTimeout(() => setSubscriptionStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium tracking-wide animate-fade-in-up">
          Édition 2026 • Le Futur Maintenant
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          L'Avenir du Code. <br />
          <span className="text-gradient">Décrypté.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          Explorez les frontières de l'innovation technologique. 
          Intelligence Artificielle, Web3, Green IT : nous analysons les forces qui façonnent le monde de demain.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <NavLink 
            to={PageRoute.PHENOMENA} 
            className="px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:shadow-[0_0_30px_rgba(8,145,178,0.6)]"
          >
            Explorer les Phénomènes
          </NavLink>
          <NavLink 
            to={PageRoute.PRINCIPLES} 
            className="group px-8 py-3.5 bg-slate-900/50 hover:bg-slate-800 text-white font-semibold border border-slate-700 rounded-lg transition-all flex items-center"
          >
            Voir les Principes <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </div>
      </section>

      {/* Stats / Trust Banner */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-slate-800 py-12">
        {[
          { icon: Globe, label: "Portée", value: "Global" },
          { icon: Zap, label: "Vitesse", value: "Temps Réel" },
          { icon: Shield, label: "Fiabilité", value: "99.9%" },
          { icon: TrendingUp, label: "Croissance", value: "+40%/an" },
        ].map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center text-center">
            <stat.icon className="w-8 h-8 text-slate-500 mb-3" />
            <span className="text-2xl font-bold text-white block">{stat.value}</span>
            <span className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Featured Articles Preview */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">À la Une</h2>
            <p className="text-slate-400">Les sujets qui dominent la conversation technique.</p>
          </div>
          <NavLink to={PageRoute.PHENOMENA} className="hidden md:flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
            Tout voir <ArrowRight className="w-4 h-4 ml-1" />
          </NavLink>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PHENOMENA_ARTICLES.slice(0, 3).map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section 
        id="newsletter-section" 
        className="relative rounded-3xl overflow-hidden p-8 md:p-16 border border-slate-800 bg-slate-900/30 scroll-mt-32"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Restez en avance sur la courbe</h2>
          <p className="text-slate-400 mb-8">
            Rejoignez 50 000+ ingénieurs et visionnaires. Recevez notre veille stratégique hebdomadaire directement dans votre boîte mail.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative">
            {subscriptionStatus === 'success' ? (
               <div className="w-full py-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 flex items-center justify-center animate-in fade-in zoom-in duration-300">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>Demande envoyée à Contact@bs-technologie.fr</span>
               </div>
            ) : (
              <>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com" 
                  required
                  disabled={subscriptionStatus === 'loading'}
                  className="flex-grow px-5 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all disabled:opacity-50"
                />
                <button 
                  type="submit"
                  disabled={subscriptionStatus === 'loading'}
                  className="px-6 py-3 bg-white text-slate-950 font-bold rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px]"
                >
                  {subscriptionStatus === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span>S'inscrire</span>
                  )}
                </button>
              </>
            )}
          </form>
          <p className="text-xs text-slate-600 mt-4">
            En cliquant sur s'inscrire, une notification automatisée est envoyée à l'équipe administrative.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;