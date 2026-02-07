import Hero from "@/components/home/Hero";
import Mission from "@/components/home/Mission";
import FeaturedPets from "@/components/home/FeaturedPets";
import JoinTeam from "@/components/home/JoinTeam";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <Mission />
      <FeaturedPets />
      <JoinTeam />
      <Footer />
    </main>
  );
}
