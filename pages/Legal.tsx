import React from 'react';
import { Scale, ArrowUpRight } from 'lucide-react';

const Legal: React.FC = () => {
  return (
    <div className="py-16 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-8">
        <Scale className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Mentions Légales</h1>
      </div>

      <div className="space-y-12 text-slate-300">
        <p className="italic text-slate-500">
          Conformément aux dispositions de la loi n°2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN), il est précisé aux utilisateurs du site NextTech.horizon l’identité des différents intervenants dans le cadre de sa réalisation et de son suivi.
        </p>

        <section className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm mr-3">1</span>
            Éditeur du site
          </h2>
          <ul className="space-y-2 leading-relaxed">
            <li><strong className="text-white">Nom du site :</strong> NextTech.horizon</li>
            <li>
              <strong className="text-white">Responsable de la publication :</strong>{' '}
              <a 
                href="https://www.bs-technologie.fr/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-slate-600 underline-offset-4 hover:decoration-cyan-400"
              >
                BS Technologie
                <ArrowUpRight className="w-3 h-3 ml-1" />
              </a>
            </li>
            <li><strong className="text-white">Statut juridique :</strong> SAAS</li>
            <li><strong className="text-white">Adresse :</strong> Saint-Etienne, France</li>
            <li><strong className="text-white">Email :</strong> [Email de contact]</li>
          </ul>
        </section>

        <section className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm mr-3">2</span>
            Hébergement
          </h2>
          <ul className="space-y-2 leading-relaxed">
            <li><strong className="text-white">Hébergeur :</strong> OVH</li>
            <li><strong className="text-white">Adresse :</strong> [Adresse de l’hébergeur]</li>
            <li><strong className="text-white">Site web :</strong> [URL de l’hébergeur]</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. Propriété intellectuelle</h2>
          <p className="mb-4 leading-relaxed">
            L’ensemble du site NextTech.horizon, incluant notamment les textes, articles, analyses, graphismes, logos, icônes, images, animations et éléments de design, est protégé par les lois françaises et internationales relatives à la propriété intellectuelle.
          </p>
          <p className="mb-4 leading-relaxed">
            Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de tout ou partie du site, quel que soit le moyen ou le procédé utilisé, est interdite sauf autorisation écrite préalable de l’éditeur.
          </p>
          <p className="leading-relaxed text-red-400/80">
            Toute exploitation non autorisée du site ou de l’un quelconque des éléments qu’il contient pourra être considérée comme constitutive d’une contrefaçon.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">4. Responsabilité</h2>
          <p className="mb-4 leading-relaxed">
            Les informations diffusées sur le site NextTech.horizon sont fournies à titre informatif et analytique.
            Malgré le soin apporté à leur exactitude, l’éditeur ne saurait garantir l’exhaustivité, l’actualité ou l’absence d’erreurs.
          </p>
          <p className="leading-relaxed">
            L’éditeur ne pourra être tenu responsable des dommages directs ou indirects résultant de l’accès ou de l’utilisation du site, y compris l’inaccessibilité, la perte de données ou la présence de virus.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">5. Données personnelles</h2>
          <p className="mb-4 leading-relaxed">
            Le site NextTech.horizon peut être amené à collecter des données personnelles (formulaire de contact, inscription à une newsletter, cookies).
            Les données collectées sont utilisées uniquement dans le cadre prévu et ne sont jamais vendues à des tiers.
          </p>
          <p className="leading-relaxed">
            Conformément au Règlement Général sur la Protection des Données (RGPD), l’utilisateur dispose d’un droit d’accès, de rectification, d’opposition et de suppression de ses données personnelles, en adressant une demande à : [email de contact].
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">6. Cookies</h2>
          <p className="leading-relaxed">
            Le site peut utiliser des cookies à des fins de mesure d’audience et d’amélioration de l’expérience utilisateur.
            L’utilisateur peut configurer son navigateur pour refuser tout ou partie des cookies.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Legal;