import { PageHeaderSection } from "@/sections/PageHeaderSection";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Referenti data kept for future use in the commented-out "Referenti" section below.
// const contatti = [
// 	{
// 		name: "Riccardo Achilli",
// 		role: "Founder & CEO",
// 		email: "r.achilli@vobiscredit.it",
// 		phone: "+39 392-7722177",
// 	},
// 	{
// 		name: "Dott. Francesco Trotta",
// 		role: "Responsabile Strategico – Closing, Acquisto e Gestione del Credito",
// 		email: "f.trotta@vobiscredit.it",
// 		phone: "+39 392-7707780",
// 	},
// 	{
// 		name: "Pino Cascioli",
// 		role: "Managing Director",
// 		email: "p.cascioli@vobiscredit.it",
// 		phone: "+39 392-7931777",
// 	},
// ];

export function Contatti() {
	return (
		<main>
			<PageHeaderSection
				eyebrow="Contatti"
				title="Parliamo del tuo progetto"
				subtitle="Il nostro team è a disposizione per analizzare le tue esigenze e offrire soluzioni su misura."
			/>

			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-14">
						{/* Form */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="bg-[#0b1c45]/10 p-8"
						>
							<h2 className="font-serif text-2xl font-bold text-[#0b1c45] mb-6">
								Inviaci un messaggio
							</h2>
							<form className="flex flex-col gap-5">
								<div>
									<Label htmlFor="nome" className="text-[#0b1c45] mb-1.5 block">
										Nome e Cognome
									</Label>
									<Input
										id="nome"
										placeholder="Il tuo nome"
										className="bg-white"
									/>
								</div>
								<div>
									<Label
										htmlFor="email"
										className="text-[#0b1c45] mb-1.5 block"
									>
										Email
									</Label>
									<Input
										id="email"
										type="email"
										placeholder="nome@azienda.it"
										className="bg-white"
									/>
								</div>
								<div>
									<Label
										htmlFor="azienda"
										className="text-[#0b1c45] mb-1.5 block"
									>
										Azienda
									</Label>
									<Input
										id="azienda"
										placeholder="Nome azienda (opzionale)"
										className="bg-white"
									/>
								</div>
								<div>
									<Label
										htmlFor="messaggio"
										className="text-[#0b1c45] mb-1.5 block"
									>
										Messaggio
									</Label>
									<Textarea
										id="messaggio"
										placeholder="Descrivi la tua richiesta"
										className="bg-white min-h-32"
									/>
								</div>
								<Button
									type="submit"
									size="lg"
									className="bg-[#0b1c45] hover:bg-[#17306d] text-white font-bold"
								>
									Invia Richiesta
								</Button>
							</form>
						</motion.div>

						{/* Info */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: 0.1 }}
						>
							<div className="mb-10">
								<h2 className="font-serif text-2xl font-bold text-[#0b1c45] mb-4">
									Sede Legale
								</h2>
								<a
									href="tel:800966560"
									className="mb-5 inline-flex items-center gap-3 bg-[#ddc98d] text-[#0b1c45] px-5 py-4 font-bold hover:bg-[#c5af6c] transition-colors shadow-md"
								>
									<Phone className="w-5 h-5 shrink-0" />
									<span>Chiama il Numero Verde 800 96 65 60</span>
								</a>
								<div className="flex items-start gap-3 text-gray-600 mb-2">
									<MapPin className="w-5 h-5 text-[#ddc98d] mt-0.5 shrink-0" />
									<span>Viale dell'Arte 19/a – 00144 Roma</span>
								</div>
								<div className="flex items-center gap-3 text-gray-600 mb-2">
									<Mail className="w-5 h-5 text-[#ddc98d] shrink-0" />
									<a
										href="mailto:info@vobiscredit.it"
										className="hover:text-[#0b1c45]"
									>
										info@vobiscredit.it
									</a>
								</div>
								<div className="flex items-center gap-3 text-gray-600">
									<Mail className="w-5 h-5 text-[#ddc98d] shrink-0" />
									<a
										href="mailto:Vobiscredit@legalmail.it"
										className="hover:text-[#0b1c45]"
									>
										pec: Vobiscredit@legalmail.it
									</a>
								</div>
								<div className="mt-3 text-sm text-gray-500">
									P.iva 18541881001 — REA RM1791277
								</div>
							</div>
							{/*}
							<h2 className="font-serif text-2xl font-bold text-[#0b1c45] mb-4">
								Referenti
							</h2>
							<div className="flex flex-col gap-5">
								{contatti.map((c) => (
									<div key={c.email} className="pb-4">
										<p className="font-semibold text-[#0b1c45]">{c.name}</p>
										<p className="text-sm text-gray-500 mb-2">{c.role}</p>
										<div className="flex items-center gap-2 text-sm text-gray-600">
											<Mail className="w-4 h-4 text-[#ddc98d]" />
											<a
												href={`mailto:${c.email}`}
												className="hover:text-[#0b1c45]"
											>
												{c.email}
											</a>
										</div>
										<div className="flex items-center gap-2 text-sm text-gray-600">
											<Phone className="w-4 h-4 text-[#ddc98d]" />
											<a
												href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
												className="hover:text-[#0b1c45]"
											>
												{c.phone}
											</a>
										</div>
									</div>
								))}
							</div>
              */}
						</motion.div>
					</div>
				</div>
			</section>
		</main>
	);
}
