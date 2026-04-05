import ParticleBackground from "@/components/ParticleBackground";
import ProfileCard from "@/components/ProfileCard";
import GoldenCTA from "@/components/GoldenCTA";
import BusinessCards from "@/components/BusinessCards";
import SocialFooter from "@/components/SocialFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col justify-between overflow-x-hidden pt-10 px-4 scroll-smooth">
      <ParticleBackground />
      
      <div className="flex-1 flex flex-col items-center w-full z-10 space-y-6">
        <ProfileCard />
        <GoldenCTA />
        <BusinessCards />
      </div>
      
      <SocialFooter />
    </main>
  );
}
