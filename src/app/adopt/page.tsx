import AdoptHero from '@/components/adopt/AdoptHero';
import AdoptionIntro from '@/components/adopt/AdoptionIntro';
import MeetOurPets from '@/components/adopt/MeetOurPets';
import RehomingInfo from '@/components/adopt/RehomingInfo';
import AdoptedStories from '@/components/adopt/AdoptedStories';
import AdoptFAQ from '@/components/adopt/AdoptFAQ';
import Footer from '@/components/Footer';

export default function AdoptPage() {
    return (
        <main className="min-h-screen bg-white">
            <AdoptHero />
            <AdoptionIntro />
            <MeetOurPets />
            <RehomingInfo />
            <AdoptedStories />
            <AdoptFAQ />
            <Footer />
        </main>
    );
}
