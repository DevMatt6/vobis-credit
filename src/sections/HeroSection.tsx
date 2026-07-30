import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
	return (
		<section className="relative min-h-screen flex items-center overflow-hidden pt-20">
			{/* Background image */}
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat"
				style={{ backgroundImage: "url('/img/hero.jpg')" }}
			/>

			{/* Dark overlay */}
			<div className="absolute inset-0 bg-gradient-to-r from-[#0b1c45]/95 via-[#0b1c45]/75 to-[#0b1c45]/30" />

			{/* Content */}
			<div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
				<div className="max-w-3xl text-left">
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="inline-flex items-center gap-2 bg-[#ddc98d]/15 px-4 py-1.5 mb-6"
					>
						<span className="w-2 h-2 bg-[#ddc98d] animate-pulse" />
						<span className="text-[#ddc98d] text-sm font-semibold">
							Gestione Crediti Deteriorati NPL & UTP
						</span>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.1 }}
						className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
					>
						Competenza, esperienza e{" "}
						<span className="text-[#ddc98d]">innovazione</span>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="text-lg text-gray-200 mb-10 leading-relaxed"
					>
						Vobis Credit S.r.l. è specializzata nell'acquisto, nella gestione e
						nella valorizzazione di portafogli di crediti deteriorati (NPL) e
						UTP, al servizio di banche, intermediari finanziari, investitori e
						imprese.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.3 }}
						className="flex flex-col sm:flex-row gap-4 justify-start"
					>
						<Button
							asChild
							size="lg"
							className="bg-[#ddc98d] hover:bg-[#c5af6c] text-[#0b1c45] font-bold px-8 shadow-lg transition-all hover:scale-105"
						>
							<Link to="/contatti">
								Contattaci
								<ArrowRight className="ml-2 w-5 h-5" />
							</Link>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="text-white bg-transparent hover:bg-white hover:text-[#0b1c45] px-8 transition-all"
						>
							<Link to="/servizi">Scopri i Servizi</Link>
						</Button>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
