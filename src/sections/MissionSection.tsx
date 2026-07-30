import { motion } from "framer-motion";

export function MissionSection() {
	return (
		<section className="py-24">
			<div className="max-w-7xl mx-auto sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-12 items-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<span className="text-[#ddc98d] font-bold uppercase text-sm tracking-widest">
						La Nostra Mission
					</span>
					<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0b1c45] mt-4 mb-6">
						Creare valore attraverso competenza, trasparenza e rapidità
						operativa
					</h2>
					<p className="text-gray-500 text-lg leading-relaxed">
						Offrendo ai clienti un partner affidabile nella gestione dei crediti
						deteriorati e contribuendo allo sviluppo di soluzioni innovative per
						il mercato finanziario. Competenza, rapidità decisionale,
						trasparenza e attenzione ai risultati rappresentano i principi che
						guidano ogni nostra attività.
					</p>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.1 }}
				>
					<img
						src="/img/gestione-credito.jpg"
						alt="La Nostra Mission"
						className="w-full h-full object-cover shadow-xl"
					/>
				</motion.div>
			</div>
		</section>
	);
}
