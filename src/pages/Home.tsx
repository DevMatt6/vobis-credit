import { HeroSection } from "@/sections/HeroSection";
import { IntroSection } from "@/sections/IntroSection";
import { ServiziOverviewSection } from "@/sections/ServiziOverviewSection";
import { MissionSection } from "@/sections/MissionSection";
import { CTABannerSection } from "@/sections/CTABannerSection";

export function Home() {
	return (
		<main>
			<HeroSection />
			<IntroSection />
			<ServiziOverviewSection />
			<MissionSection />
			<CTABannerSection />
		</main>
	);
}
