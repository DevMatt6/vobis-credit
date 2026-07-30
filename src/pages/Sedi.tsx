import { PageHeaderSection } from "@/sections/PageHeaderSection";
import { CTABannerSection } from "@/sections/CTABannerSection";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const sedi = [
  {
    city: "Roma",
    address: "Viale dell'Arte 19/a – 00144 Roma",
    desc: "Sede operativa e direzionale, punto di riferimento per il coordinamento delle attività societarie, finanziarie e di gestione dei portafogli creditizi.",
    mapQuery: "Viale dell'Arte 19/a, 00144 Roma",
  },
  {
    city: "Milano",
    address: "Via Lazzaro Papi, 3",
    desc: "La sede di Milano è dedicata allo sviluppo commerciale, alle relazioni con investitori, banche, intermediari finanziari e operatori del mercato dei crediti deteriorati, rafforzando la presenza della società nel principale polo finanziario del Paese.",
    mapQuery: "Via Lazzaro Papi, 3, Milano",
  },
];

export function Sedi() {
  return (
    <main>
      <PageHeaderSection
        eyebrow="Le Nostre Sedi"
        title="Presenti nei principali centri finanziari italiani"
        subtitle="Vobis Credit S.r.l. opera su tutto il territorio nazionale attraverso due sedi strategicamente posizionate."
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            {sedi.map((s, i) => (
              <motion.div
                key={s.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="overflow-hidden shadow-card"
              >
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&output=embed`}
                  title={`Mappa sede di ${s.city}`}
                  className="w-full h-56"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-8 bg-[#0b1c45]/10">
                  <h3 className="font-serif text-2xl font-bold text-[#0b1c45] mb-2">{s.city}</h3>
                  <div className="flex items-start gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-[#ddc98d] mt-1 shrink-0" />
                    <span className="text-gray-600 text-sm">{s.address}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Grazie alla presenza a Roma e Milano, Vobis Credit S.r.l. garantisce un presidio efficace del
            territorio nazionale, offrendo ai propri clienti un servizio qualificato, tempestivo e orientato
            alla creazione di valore.
          </motion.p>
        </div>
      </section>

      <CTABannerSection />
    </main>
  );
}
