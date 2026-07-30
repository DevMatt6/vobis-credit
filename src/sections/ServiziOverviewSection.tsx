import { motion } from "framer-motion";
import {
	Search,
	ShoppingCart,
	FileSearch,
	TrendingUp,
	Home as HomeIcon,
	Scale,
	LineChart,
} from "lucide-react";

const servizi = [
	{
		icon: Search,
		title: "Analisi e Selezione",
		desc: "Analisi e selezione di portafogli NPL (Non Performing Loans) e UTP (Unlikely To Pay).",
	},
	{
		icon: ShoppingCart,
		title: "Acquisto Portafogli",
		desc: "Acquisto di portafogli di crediti secured e unsecured.",
	},
	{
		icon: FileSearch,
		title: "Due Diligence",
		desc: "Due diligence economica, finanziaria, immobiliare e documentale.",
	},
	{
		icon: TrendingUp,
		title: "Servicing & Asset Management",
		desc: "Gestione e valorizzazione dei crediti mediante attività di servicing e asset management.",
	},
	{
		icon: HomeIcon,
		title: "Possessing Immobiliare",
		desc: "Gestione delle posizioni fino al possessing, con acquisizione e valorizzazione degli immobili sottostanti.",
	},
	{
		icon: Scale,
		title: "Recupero Crediti",
		desc: "Recupero del credito in fase stragiudiziale e coordinamento delle attività giudiziali tramite professionisti specializzati.",
	},
	{
		icon: LineChart,
		title: "Trading di Portafogli",
		desc: "Attività di trading di portafogli e singole posizioni creditizie.",
	},
];

export function ServiziOverviewSection() {
	return (
		<section className="py-24 bg-[#0b1c45]/10">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center max-w-3xl mx-auto mb-16">
					<span className="text-[#ddc98d] font-bold uppercase text-sm tracking-widest">
						I Nostri Servizi
					</span>
					<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0b1c45] mt-3">
						Un servizio integrato lungo l'intero ciclo di vita del credito
					</h2>
				</div>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{servizi.map((s, i) => (
						<motion.div
							key={s.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.06 }}
							className="bg-white p-8 shadow-card hover:shadow-card-hover transition-shadow"
						>
							<div className="w-14 h-14 bg-[#0b1c45] flex items-center justify-center mb-5">
								<s.icon className="w-7 h-7 text-[#ddc98d]" />
							</div>
							<h3 className="font-serif text-lg font-bold text-[#0b1c45] mb-2">
								{s.title}
							</h3>
							<p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
