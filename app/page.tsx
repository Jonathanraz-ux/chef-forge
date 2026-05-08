import Link from 'next/link';

export default function KitchenAffiliateSite() {
  const products = [
    {
      name: "Couteau de Chef Premium",
      description: "Un couteau ultra polyvalent pour cuisiner comme un professionnel.",
      image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?q=80&w=1200&auto=format&fit=crop",
      affiliateLink: "VOTRE_LIEN_AMAZON_ICI", // Remplacez ici
    },
    {
name: "Poêle en Acier Carbone",
description: "La poêle des chefs pour une cuisson parfaite et une saisie puissante.",
image: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?q=80&w=1200&auto=format&fit=crop",
affiliateLink: "VOTRE_LIEN_AMAZON_ICI",
    },
    {
      name: "Thermomètre de Cuisine",
      description: "Contrôlez vos cuissons avec précision.",
      image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop",
      affiliateLink: "VOTRE_LIEN_AMAZON_ICI",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="Cuisine de chef"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6">ChefForge</h1>
            <p className="text-xl mb-8">Le matériel des pros, sélectionné pour votre cuisine.</p>
            <div className="flex gap-4">
              <Link href="#produits" className="bg-white text-black px-6 py-3 rounded-2xl font-bold">
                Voir la sélection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION AFFILIATION BANNIÈRE (Optionnel) */}
      <div className="bg-gray-50 py-4 border-b text-center">
        <p className="text-xs text-gray-400 uppercase tracking-widest">Partenaires officiels</p>
        <div className="flex justify-center gap-8 py-4 opacity-60">
           {/* INSÉREZ VOS SCRIPTS DE BANNIÈRES ICI (Amazon Native Ads, etc.) */}
           <div className="h-10 w-32 bg-gray-200 rounded animate-pulse flex items-center justify-center text-[10px]">PUB AFFILIATION 1</div>
           <div className="h-10 w-32 bg-gray-200 rounded animate-pulse flex items-center justify-center text-[10px]">PUB AFFILIATION 2</div>
        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <section id="produits" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-black mb-12">Les Indispensables</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition">
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>
                
                {/* BOUTON D'AFFILIATION */}
                <a
                  href={product.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition"
                >
                  Vérifier le prix sur Amazon
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG / GUIDES SECTION - REDIRECTION VERS VOS PAGES */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black mb-12">Nos Guides d'Achat</h2>
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* CARTE : COUTEAUX (Vers /couteaux/page.tsx) */}
            <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4">Les Meilleurs Couteaux 2026</h3>
              <p className="text-gray-400 mb-6">Découvrez notre comparatif complet sur les lames professionnelles.</p>
              <Link 
                href="/couteaux" 
                className="inline-block border border-white px-6 py-2 rounded-xl hover:bg-white hover:text-black transition"
              >
                Lire l'article
              </Link>
            </div>

            {/* CARTE : POÊLES (Prêt pour votre prochaine page) */}
            <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4">Poêles en Acier vs Inox</h3>
              <p className="text-gray-400 mb-6">Le guide ultime pour ne plus jamais rater vos cuissons de viande.</p>
              <Link 
                href="/poeles" 
                className="inline-block border border-white px-6 py-2 rounded-xl hover:bg-white hover:text-black transition"
              >
                Lire l'article
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER AVEC MENTION LÉGALE AFFILIATION (Obligatoire par la loi) */}
      <footer className="py-12 px-6 border-t text-center text-gray-500 text-sm">
        <p className="max-w-2xl mx-auto mb-4">
          En tant que Partenaire Amazon, ChefForge réalise un bénéfice sur les achats remplissant les conditions requises.
        </p>
        <p>© 2026 ChefForge - Passion Cuisine</p>
      </footer>
    </div>
  );
}