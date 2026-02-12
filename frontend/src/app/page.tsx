import Footer from '@/components/common/Footer';
import Header from '@/components/common/Header';
import CtaSection from '@/components/landing/CtaSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import HeroSection from '@/components/landing/HeroSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';

export default function Home() {
	return (
		<>
			<Header />
			<main>
				<HeroSection />
				<FeaturesSection />
				<HowItWorksSection />
				<CtaSection />
			</main>
			<Footer />
		</>
	);
}
