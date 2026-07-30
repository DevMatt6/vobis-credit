import { motion } from "framer-motion";

export function IntroSection() {
	return (
		<section className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid lg:grid-cols-2 gap-14 items-center">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<img
							src="/img/finance.jpeg"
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
						<span className="text-[#ddc98d] font-bold uppercase text-sm tracking-widest">
							Chi Siamo
						</span>
						<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0b1c45] mt-3 mb-6">
							Un partner specializzato nella gestione dei crediti deteriorati
						</h2>
						<p className="text-gray-600 leading-relaxed mb-4">
							Vobis Credit S.r.l. è una società specializzata nell'acquisto,
							nella gestione e nella valorizzazione di portafogli di crediti
							deteriorati (NPL – Non Performing Loans) e UTP (Unlikely To Pay),
							operando nel rispetto della normativa vigente e delle
							autorizzazioni previste dalla legge, tra cui quelle di cui
							all'art. 115 T.U.L.P.S. e, ove applicabili, alla disciplina
							prevista dagli artt. 114 e seguenti del Testo Unico Bancario.
						</p>
						<p className="text-gray-600 leading-relaxed">
							L'obiettivo della società è offrire soluzioni altamente
							specializzate a banche, intermediari finanziari, investitori e
							imprese attraverso un modello operativo che coniuga competenze
							finanziarie, legali e commerciali.
						</p>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
