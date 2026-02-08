import Hero from "@/components/home/Hero";
import ActionCards from "@/components/home/ActionCards";
import Mission from "@/components/home/Mission";
import FeaturedPets from "@/components/home/FeaturedPets";
import JoinTeam from "@/components/home/JoinTeam";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <ActionCards />
      <Mission />
      <FeaturedPets />
      <JoinTeam />
      <Footer />
    </main>
  );
}
