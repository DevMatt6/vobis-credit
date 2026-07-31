import { PageHeaderSection } from "@/sections/PageHeaderSection";
import { CTABannerSection } from "@/sections/CTABannerSection";
import { motion } from "framer-motion";

const featured = {
	name: "Dott. Francesco Trotta",
	role: "Responsabile Selezione, Acquisto e Gestione dei Crediti",
	desc: "È responsabile dell'individuazione, dell'analisi e dell'acquisizione dei portafogli NPL e UTP, coordinandone successivamente la gestione operativa. Svolge la propria attività in stretta collaborazione con l'Avv. Alex Alessi, responsabile del coordinamento delle operazioni di closing e delle attività di recupero stragiudiziale.",

	img: "/img/cascioli.jpeg",
};

const team = [
	{
		name: "Dott. Riccardo Achilli",
		role: "Responsabile Sviluppo Commerciale — Founder & CEO",
		desc: "Guida lo sviluppo del business, la creazione di nuove partnership strategiche e le relazioni commerciali con banche, intermediari finanziari, fondi e investitori.",
	},
	{
		name: "Dott. Pino Cascioli",
		role: "Responsabile Finanziario",
		desc: "Coordina la pianificazione economico-finanziaria della società, le attività di investimento e le relazioni con gli operatori finanziari e gli investitori istituzionali.",
	},
];

export function Management() {
	return (
		<main>
			<PageHeaderSection
				eyebrow="Il Management"
				title="Un team di professionisti specializzati"
				subtitle="Competenze finanziarie, legali e commerciali al servizio della valorizzazione del credito"
			/>

			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					{/* Featured member — full width, alone, with photo */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
						className="bg-[#0b1c45]/10 p-8 flex flex-col sm:flex-row gap-6 items-center justify-center mb-8"
					>
						<img
							src={featured.img}
							alt={featured.name}
							className="w-72 h-72 sm:w-[26rem] sm:h-[26rem] object-cover shrink-0"
						/>
						<div>
							<h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0b1c45]">
								{featured.name}
							</h3>
							<p className="text-[#ddc98d] text-base font-semibold mb-2">
								{featured.role}
							</p>
							<p className="text-gray-600 text-base leading-relaxed">
								{featured.desc}
							</p>
						</div>
					</motion.div>

					{/* Other members — together, no photos */}
					<div className="grid sm:grid-cols-1 gap-6">
						{team.map((m, i) => (
							<motion.div
								key={m.name}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
								className="bg-[#0b1c45]/10 p-12"
							>
								<h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0b1c45]">
									{m.name}
								</h3>
								<p className="text-[#ddc98d] text-base font-semibold mb-2">
									{m.role}
								</p>
								<p className="text-gray-600 text-base leading-relaxed">
									{m.desc}
								</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<CTABannerSection />
		</main>
	);
}
