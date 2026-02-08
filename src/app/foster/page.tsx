import FosterHero from '@/components/foster/FosterHero';
import FosteringExplained from '@/components/foster/FosteringExplained';
import FosterCTA from '@/components/foster/FosterCTA';
import FosterStories from '@/components/foster/FosterStories';
import FosterFAQ from '@/components/foster/FosterFAQ';
import Footer from '@/components/Footer';

export default function FosterPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <FosterHero />
            <FosteringExplained />
            <FosterCTA />
            <FosterStories />
            <FosterFAQ />
            <Footer />
        </main>
    );
}
