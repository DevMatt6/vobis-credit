import { PageHeaderSection } from "@/sections/PageHeaderSection";
import { MissionSection } from "@/sections/MissionSection";
import { CTABannerSection } from "@/sections/CTABannerSection";
import { motion } from "framer-motion";

const valori = [
	{
		title: "Competenza",
		desc: "Un modello operativo che coniuga competenze finanziarie, legali e commerciali.",
	},
	{
		title: "Trasparenza",
		desc: "Operiamo nel rispetto della normativa vigente e delle autorizzazioni previste dalla legge.",
	},
	{
		title: "Rapidità Operativa",
		desc: "Un approccio integrato, rapido ed efficace nella valorizzazione delle posizioni creditorie.",
	},
];

export function ChiSiamo() {
	return (
		<main>
			<PageHeaderSection
				eyebrow="Chi Siamo"
				title="Vobis Credit S.r.l."
				subtitle="Competenza, esperienza e innovazione nella gestione dei crediti deteriorati"
			/>

			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-14 items-center mb-20">
						<motion.div
							initial={{ opacity: 0, x: -30 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
						>
							<img
								src="/img/milano.jpeg"
								alt="Vobis Credit"
								className="shadow-xl w-full h-auto"
							/>
						</motion.div>
						<motion.div
							initial={{ opacity: 0, x: 30 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
						>
							<h2 className="font-serif text-3xl font-bold text-[#0b1c45] mb-6">
								La nostra storia
							</h2>
							<p className="text-gray-600 leading-relaxed mb-4">
								Vobis Credit S.r.l. è una società specializzata nell'acquisto,
								nella gestione e nella valorizzazione di portafogli di crediti
								deteriorati (NPL – Non Performing Loans) e UTP (Unlikely To
								Pay), operando nel rispetto della normativa vigente e delle
								autorizzazioni previste dalla legge, tra cui quelle di cui
								all'art. 115 T.U.L.P.S. e, ove applicabili, alla disciplina
								prevista dagli artt. 114 e seguenti del Testo Unico Bancario.
							</p>
							<p className="text-gray-600 leading-relaxed mb-4">
								L'obiettivo della società è offrire soluzioni altamente
								specializzate a banche, intermediari finanziari, investitori e
								imprese attraverso un modello operativo che coniuga competenze
								finanziarie, legali e commerciali.
							</p>
							<p className="text-gray-600 leading-relaxed">
								Vobis Credit segue l'intero processo di valorizzazione del
								credito: dall'analisi e selezione dei portafogli all'acquisto,
								dalla gestione stragiudiziale e giudiziale fino alla
								valorizzazione delle garanzie reali. Particolare attenzione è
								riservata ai crediti assistiti da garanzie ipotecarie, con
								l'obiettivo di massimizzarne il valore economico e, ove ne
								ricorrano i presupposti normativi e fiscali, favorire operazioni
								di trasformazione dei relativi benefici in Deferred Tax Assets
								(DTA).
							</p>
						</motion.div>
					</div>

					<div className="grid sm:grid-cols-3 gap-6">
						{valori.map((v, i) => (
							<motion.div
								key={v.title}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: i * 0.08 }}
								className="bg-[#0b1c45]/10 p-8"
							>
								<h3 className="font-serif text-lg font-bold text-[#0b1c45] mb-2">
									{v.title}
								</h3>
								<p className="text-gray-600 text-sm leading-relaxed">
									{v.desc}
								</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<MissionSection />
			<CTABannerSection />
		</main>
	);
}
