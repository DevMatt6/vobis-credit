import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTABannerSection() {
	return (
		<section className="">
			<div className="">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="relative overflow-hidden bg-[#0b1c45] px-8 sm:px-20 py-24 sm:py-32 text-center"
					style={{
						backgroundImage: "url('/img/hero.jpg')",
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
				>
					<div className="absolute inset-0 bg-[#0b1c45]/80" />
					<div className="relative">
						<h2 className="font-serif text-4xl sm:text-4xl font-bold text-white mb-4 max-w-xl mx-auto">
							Vuoi valorizzare i tuoi portafogli di crediti deteriorati?
						</h2>
						<p className="text-gray-300 mb-8 max-w-2xl mx-auto">
							Il nostro team è a disposizione per analizzare le tue esigenze e
							offrire soluzioni su misura per banche, intermediari finanziari,
							investitori e imprese.
						</p>
						<Button
							asChild
							size="lg"
							className="bg-[#ddc98d] hover:bg-[#c5af6c] text-[#0b1c45] font-bold px-8 shadow-lg"
						>
							<Link to="/contatti">
								Contattaci
								<ArrowRight className="ml-2 w-5 h-5" />
							</Link>
						</Button>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
