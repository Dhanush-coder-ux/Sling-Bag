import React from 'react';
import { Check, X, ShieldCheck, Zap, Feather, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const ComparisonSection = () => {
  const comparisonData = [
    {
      feature: "Weight & Bulkiness",
      slingBag: "Featherlight 380g ergonomic profile",
      traditional: "Heavy (1.2kg+), bulky & strain-inducing",
      cheapPouch: "Flimsy, zero structural support"
    },
    {
      feature: "Speed of Access",
      slingBag: "Instant 1-second chest swing & magnetic open",
      traditional: "Must remove backpack and unzip multiple compartments",
      cheapPouch: "Stiff zippers that catch easily"
    },
    {
      feature: "Weather & Waterproofing",
      slingBag: "IPX5 840D Ballistic Nylon + YKK AquaGuard",
      traditional: "Needs separate rain cover",
      cheapPouch: "Soaks through in light drizzle"
    },
    {
      feature: "Theft Prevention",
      slingBag: "Chest-worn visual contact + RFID Hidden Pocket",
      traditional: "Vulnerable rear blindspot for pickpockets",
      cheapPouch: "Thin unreinforced straps easily sliced"
    },
    {
      feature: "Aesthetic Appeal",
      slingBag: "Architectural luxury & streetwear elevated",
      traditional: "School-student or hiking look",
      cheapPouch: "Outdated tourist waist pack look"
    }
  ];

  return (
    <section className="py-24 bg-gray-50/70 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-purple-600 bg-purple-50 px-3.5 py-1.5 rounded-full border border-purple-100">
            The Carry Evolution
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mt-4 tracking-tight">
            Engineered Above the Rest
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500">
            See how Sling Bag fundamentally outperforms traditional backpacks and standard pouches across every daily metric.
          </p>
        </div>

        {/* Comparison Table / Matrix */}
        <div className="overflow-x-auto">
          <div className="min-w-[650px] bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-12 bg-gray-100/70 p-5 border-b border-gray-200 text-xs uppercase font-extrabold tracking-wider text-gray-600">
              <div className="col-span-4">Metric / Feature</div>
              <div className="col-span-4 text-black flex items-center gap-1.5 font-black text-sm">
                <ShoppingBag className="w-4 h-4 text-purple-600" />
                <span>Sling Bag Pro</span>
              </div>
              <div className="col-span-2 text-gray-400">Bulky Backpack</div>
              <div className="col-span-2 text-gray-400">Cheap Pouch</div>
            </div>

            <div className="divide-y divide-gray-100 text-sm">
              {comparisonData.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 p-5 items-center hover:bg-gray-50/80 transition-colors">
                  <div className="col-span-4 font-bold text-gray-900 pr-4">
                    {row.feature}
                  </div>
                  <div className="col-span-4 font-semibold text-purple-700 bg-purple-50/40 p-3 rounded-2xl border border-purple-100/60 flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>{row.slingBag}</span>
                  </div>
                  <div className="col-span-2 text-gray-500 text-xs px-2 flex items-start gap-1.5">
                    <X className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="col-span-2 text-gray-500 text-xs px-2 flex items-start gap-1.5">
                    <X className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>{row.cheapPouch}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ComparisonSection;
