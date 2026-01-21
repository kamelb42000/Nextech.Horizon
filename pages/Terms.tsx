import React from 'react';
import { ScrollText } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="py-16 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-8">
        <ScrollText className="w-8 h-8 text-purple-400" />
        <h1 className="text-4xl font-bold text-white">Conditions Générales d’Utilisation (CGU)</h1>
      </div>

      <div className="space-y-12 text-slate-300">
        
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. Objet</h2>
          <p className="leading-relaxed">
            Les présentes Conditions Générales d’Utilisation ont pour objet de définir les modalités d’accès et d’utilisation du site NextTech.horizon, dédié à l’actualité technologique, aux innovations numériques et aux grands principes de la technologie informatique.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. Accès au site</h2>
          <ul className="list-disc pl-5 space-y-2 leading-relaxed marker:text-purple-500">
            <li>Le site est accessible gratuitement à tout utilisateur disposant d’un accès à Internet.</li>
            <li>Tous les frais liés à l’accès au site (matériel, logiciels, connexion Internet) sont à la charge de l’utilisateur.</li>
            <li>L’éditeur se réserve le droit de suspendre, limiter ou interrompre l’accès au site à tout moment pour maintenance ou mise à jour.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. Utilisation du contenu</h2>
          <p className="mb-4 leading-relaxed">
            Les contenus publiés sur NextTech.horizon (articles, analyses, dossiers, opinions) sont destinés à un usage personnel et non commercial.
          </p>
          <p className="mb-2">L’utilisateur s’engage à :</p>
          <ul className="list-disc pl-5 space-y-2 leading-relaxed marker:text-purple-500">
            <li>Ne pas reproduire ou diffuser le contenu sans autorisation.</li>
            <li>Ne pas utiliser le site à des fins illégales.</li>
            <li>Respecter les droits de propriété intellectuelle.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">4. Responsabilité de l’utilisateur</h2>
          <p className="leading-relaxed">
            L’utilisateur est seul responsable de l’usage qu’il fait des informations présentes sur le site.
            Les analyses et opinions publiées ne constituent ni un conseil professionnel, ni un engagement contractuel.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">5. Liens externes</h2>
          <p className="leading-relaxed">
            Le site peut contenir des liens vers des sites tiers.
            L’éditeur ne peut être tenu responsable du contenu, des politiques de confidentialité ou des pratiques de ces sites externes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">6. Modification des CGU</h2>
          <p className="leading-relaxed">
            L’éditeur se réserve le droit de modifier à tout moment les présentes CGU afin de les adapter aux évolutions du site ou de la législation.
            Les CGU applicables sont celles en vigueur au moment de la consultation du site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">7. Droit applicable</h2>
          <p className="leading-relaxed">
            Les présentes CGU sont régies par le droit français.
            En cas de litige, et à défaut de résolution amiable, les tribunaux français seront seuls compétents.
          </p>
        </section>

      </div>
    </div>
  );
};

export default Terms;