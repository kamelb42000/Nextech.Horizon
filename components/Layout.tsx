import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Cpu, ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../types';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleSubscribeClick = () => {
    // Si on n'est pas sur la page d'accueil, on y va d'abord
    if (location.pathname !== PageRoute.HOME) {
      navigate(PageRoute.HOME);
      // On attend un court instant que la page charge pour scroller
      setTimeout(() => {
        const section = document.getElementById('newsletter-section');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Si on est déjà sur l'accueil, on scroll directement
      const section = document.getElementById('newsletter-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Accueil', path: PageRoute.HOME },
    { label: 'Phénomènes', path: PageRoute.PHENOMENA },
    { label: 'Principes', path: PageRoute.PRINCIPLES },
    { label: 'Veille', path: PageRoute.WATCH },
    { label: 'Vision', path: PageRoute.ABOUT },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass-panel py-3 shadow-lg shadow-black/20' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <NavLink to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              NexTech<span className="text-cyan-400">.</span>Horizon
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 hover:text-cyan-400 ${
                    isActive ? 'text-cyan-400' : 'text-slate-400'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button 
              onClick={handleSubscribeClick}
              className="px-5 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              S'abonner
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-slate-800 absolute w-full">
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-base font-medium py-2 border-b border-slate-800 ${
                      isActive ? 'text-cyan-400' : 'text-slate-400'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button 
                onClick={handleSubscribeClick}
                className="w-full text-left text-base font-medium py-2 text-cyan-400"
              >
                S'abonner à la Newsletter
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow z-10 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="z-10 mt-20 border-t border-slate-800 bg-slate-950/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Cpu className="w-5 h-5 text-cyan-500" />
                <span className="text-lg font-bold text-white">NexTech.Horizon</span>
              </div>
              <p className="text-slate-500 text-sm max-w-md leading-relaxed mb-6">
                Votre source de référence pour comprendre l'architecture du futur. 
                Décryptage des innovations, analyse des tendances et veille stratégique pour les pionniers du numérique.
              </p>
              
              {/* Backlink Partner */}
              <div className="inline-block p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                <p className="text-xs text-slate-400 mb-1">Architecture technique réalisée par</p>
                <a 
                  href="https://www.bs-technologie.fr/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group flex items-center text-sm font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  BS Technologie - Logiciels Sur Mesure
                  <ArrowUpRight className="w-3 h-3 ml-1 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explorer</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><NavLink to={PageRoute.PHENOMENA} className="hover:text-cyan-400 transition-colors">Intelligence Artificielle</NavLink></li>
                <li><NavLink to={PageRoute.PHENOMENA} className="hover:text-cyan-400 transition-colors">Blockchain</NavLink></li>
                <li><NavLink to={PageRoute.PRINCIPLES} className="hover:text-cyan-400 transition-colors">Cybersécurité</NavLink></li>
                <li><NavLink to={PageRoute.PRINCIPLES} className="hover:text-cyan-400 transition-colors">Cloud Computing</NavLink></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
            <p>&copy; 2026 NexTech Horizon. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <NavLink to={PageRoute.LEGAL} className="hover:text-cyan-400 transition-colors">Mentions légales</NavLink>
              <NavLink to={PageRoute.TERMS} className="hover:text-cyan-400 transition-colors">CGU</NavLink>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;