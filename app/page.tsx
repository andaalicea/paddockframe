import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { LeaderboardTeaser } from "@/components/home/LeaderboardTeaser";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <HowItWorks />
      <LeaderboardTeaser />
    </div>
  );
}
