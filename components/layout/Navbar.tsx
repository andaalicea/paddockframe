"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-foreground text-background font-bold flex items-center justify-center rounded-md italic transition-transform group-hover:scale-105">
            PF
          </div>
          <span className="font-bold tracking-tight text-xl">Pitlane Frames.</span>
        </Link>
        <div className="hidden md:flex space-x-6 text-sm font-medium text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/leaderboard" className="hover:text-foreground transition-colors">Leaderboard</Link>
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
        </div>
        <Link href="/photobooth">
          <Button size="sm" className="font-semibold italic">
            Mulai Foto
          </Button>
        </Link>
      </div>
    </nav>
  );
}
