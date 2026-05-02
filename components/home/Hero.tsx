import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <header className="container mx-auto px-4 py-20 text-center max-w-4xl fade-in">
      <div className="inline-block bg-muted text-muted-foreground text-xs font-semibold px-3 py-1 rounded-full mb-6 border border-border">
        v1.0 MVP Fan-Project
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 uppercase italic text-foreground">
        Paddock Vibes,<br />Anywhere.
      </h1>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
        Photobooth digital pertama untuk fans MotoGP & F1. Bikin konten fan-service epik bareng pembalap favoritmu tanpa antri, tanpa aplikasi, dan 100% gratis.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link href="/photobooth">
          <Button size="lg" className="font-bold italic w-full sm:w-auto">
            Buka Photobooth
          </Button>
        </Link>
        <Link href="/leaderboard">
          <Button variant="outline" size="lg" className="font-bold italic w-full sm:w-auto">
            Lihat Leaderboard
          </Button>
        </Link>
      </div>
    </header>
  );
}
