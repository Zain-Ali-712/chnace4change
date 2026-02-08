import DonateHero from '@/components/donate/DonateHero';
import DonateStats from '@/components/donate/DonateStats';
import WhyDonate from '@/components/donate/WhyDonate';
import DonateFood from '@/components/donate/DonateFood';
import DonateMedical from '@/components/donate/DonateMedical';
import Footer from '@/components/Footer';

export default function DonatePage() {
    return (
        <main className="min-h-screen bg-white">
            <DonateHero />
            <DonateStats />
            <WhyDonate />
            <DonateFood />
            <DonateMedical />
            <Footer />
        </main>
    );
}
