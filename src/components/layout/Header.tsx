import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";

const navItems = [
	{ label: "Home", href: "/" },
	{ label: "Chi Siamo", href: "/chi-siamo" },
	{ label: "Il Management", href: "/management" },
	{ label: "Servizi", href: "/servizi" },
	{ label: "Le Nostre Sedi", href: "/sedi" },
	{ label: "Contatti", href: "/contatti" },
];

export function Header() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const location = useLocation();

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 40);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [location]);

	const transparent = !isScrolled;

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isScrolled
					? "bg-white shadow-lg py-3"
					: "bg-transparent border-b border-white/15 py-5"
			}`}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
				{/* Logo */}
				<Link to="/" className="flex items-center">
					<img
						src="/logo-vobis.svg"
						alt="Vobis Credit S.r.l."
						className={`h-16 w-auto transition-all duration-300 ${
							transparent ? "brightness-0 invert" : ""
						}`}
					/>
				</Link>

				{/* Desktop Nav */}
				<nav className="hidden md:flex items-center gap-1">
					{navItems.map((item) => (
						<Link
							key={item.href}
							to={item.href}
							className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
								location.pathname === item.href
									? "text-[#ddc98d]"
									: transparent
										? "text-white hover:text-[#ddc98d]"
										: "text-[#0b1c45] hover:text-[#ddc98d]"
							}`}
						>
							{item.label}
						</Link>
					))}
					<a
						href="tel:800966560"
						className="ml-3 px-5 py-2.5 bg-[#ddc98d] text-[#0b1c45] text-sm font-bold hover:bg-[#c5af6c] transition-colors shadow-md inline-flex items-center gap-2"
					>
						<Phone className="w-4 h-4" />
						<span>800 96 65 60</span>
					</a>
				</nav>

				{/* Mobile toggle */}
				<button
					className={`md:hidden p-2 ${transparent ? "text-white" : "text-[#0b1c45]"}`}
					onClick={() => setIsMobileMenuOpen((v) => !v)}
					aria-label="Menu"
				>
					{isMobileMenuOpen ? (
						<X className="w-6 h-6" />
					) : (
						<Menu className="w-6 h-6" />
					)}
				</button>
			</div>

			{/* Mobile Nav */}
			{isMobileMenuOpen && (
				<div className="md:hidden bg-white shadow-lg">
					<nav className="flex flex-col px-4 py-4 gap-1">
						{navItems.map((item) => (
							<Link
								key={item.href}
								to={item.href}
								className={`px-3 py-2.5 text-sm font-semibold rounded-md ${
									location.pathname === item.href
										? "text-[#ddc98d] bg-[#0b1c45]"
										: "text-[#0b1c45] hover:bg-[#0b1c45]/10"
								}`}
							>
								{item.label}
							</Link>
						))}
						<a
							href="tel:800966560"
							className="mt-2 px-4 py-3 bg-[#ddc98d] text-[#0b1c45] text-sm font-bold text-center inline-flex items-center justify-center gap-2"
						>
							<Phone className="w-4 h-4" />
							<span>Chiama il Numero Verde</span>
						</a>
					</nav>
				</div>
			)}
		</header>
	);
}
