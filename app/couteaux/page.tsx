import Link from 'next/link';

export default function CouteauxPage() {
  const knives = [
    {
    id: 1,
name: "Victorinox Fibrox",
tag: "Meilleur Rapport Qualité/Prix",
score: "9.2/10",
description: "Le couteau de travail par excellence. Utilisé dans la majorité des cuisines professionnelles pour sa robustesse et son tranchant durable.",
pros: ["Poids plume", "Manche antidérapant", "Facile à affûter"],
cons: ["Design utilitaire", "Manche en plastique"],
image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?q=80&w=1200&auto=format&fit=crop",
link: "VOTRE_LIEN_AFFILIE_ICI"
    },
    {
      id: 2,
      name: "Wüsthof Classic",
      tag: "Le Choix des Chefs",
      score: "9.5/10",
      description: "La précision allemande à son apogée. Forgé d'une seule pièce, ce couteau offre un équilibre parfait pour les travaux intensifs.",
      pros: ["Équilibre parfait", "Tranchant rasoir", "Garde de sécurité"],
      cons: ["Prix élevé", "Assez lourd"],
      image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?q=80&w=1200&auto=format&fit=crop",
      link: "VOTRE_LIEN_AFFILIE_ICI"
    },
    {
      id: 3,
      name: "Global G-2",
      tag: "Précision Japonaise",
      score: "9.3/10",
      description: "Une icône du design. Son acier CROMOVA 18 offre une finesse de coupe incomparable, idéal pour le travail de précision.",
      pros: ["Design monobloc", "Acier très dur", "Look iconique"],
      cons: ["Manche parfois glissant", "Entretien délicat"],
      image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?q=80&w=1200&auto=format&fit=crop",
      link: "VOTRE_LIEN_AFFILIE_ICI"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* HEADER DE LA PAGE */}
      <nav className="bg-white border-b px-6 py-4 mb-12">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-xl font-black text-black">
            ← Chef<span className="text-orange-500">Forge</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
            Meilleurs Couteaux <br/>de Cuisine en 2026
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
            Nous avons testé plus de 50 modèles pour ne retenir que les 3 essentiels. 
            Que vous soyez débutant ou chef confirmé, voici les lames qui ne vous lâcheront jamais.
          </p>
        </div>

        {/* LISTE DES PRODUITS */}
        <div className="space-y-12">
          {knives.map((knife) => (
            <div key={knife.id} className="bg-white rounded-[2rem] shadow-sm border overflow-hidden flex flex-col md:flex-row hover:shadow-xl transition-shadow duration-300">
              {/* IMAGE SECTION */}
              <div className="md:w-1/3 relative">
                <img 
                  src={knife.image} 
                  alt={knife.name} 
                  className="w-full h-full object-cover min-h-[300px]" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-orange-600 shadow-sm">
                  {knife.tag}
                </div>
              </div>

              {/* CONTENT SECTION */}
              <div className="md:w-2/3 p-8 md:p-12">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-3xl font-black text-gray-900">{knife.name}</h2>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-900">{knife.score}</span>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Expert Score</p>
                  </div>
                </div>

                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {knife.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-green-50 p-4 rounded-2xl">
                    <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                      ✅ Points Forts
                    </h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      {knife.pros.map((pro, i) => <li key={i}>• {pro}</li>)}
                    </ul>
                  </div>
                  <div className="bg-red-50 p-4 rounded-2xl">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      ⚠️ Points Faibles
                    </h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      {knife.cons.map((con, i) => <li key={i}>• {con}</li>)}
                    </ul>
                  </div>
                </div>

                <a 
                  href={knife.link}
                  target="_blank"
                  className="inline-block w-full text-center bg-black text-white text-lg font-bold py-4 rounded-2xl hover:bg-orange-600 transition-colors shadow-lg shadow-black/10"
                >
                  Voir le meilleur prix sur Amazon
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* SECTION CONSEIL RAPIDE */}
      <section className="max-w-4xl mx-auto mt-20 px-6">
        <div className="bg-orange-100 p-8 rounded-[2rem] border-2 border-orange-200">
          <h3 className="text-2xl font-black text-orange-900 mb-4">L'avis de l'expert 💡</h3>
          <p className="text-orange-800 leading-relaxed">
            "Si vous ne devez en acheter qu'un seul, choisissez le <strong>Wüsthof Classic</strong>. 
            C'est un investissement pour les 20 prochaines années. Si votre budget est serré, le <strong>Victorinox</strong> 
            fait le même travail de coupe, bien que moins noble en main."
          </p>
        </div>
      </section>
    </div>
  );
}