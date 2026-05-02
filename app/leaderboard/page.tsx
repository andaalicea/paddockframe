import { LeaderboardTeaser } from "@/components/home/LeaderboardTeaser";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function LeaderboardPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-8 gap-2">
          <ChevronLeft className="w-4 h-4" /> Kembali
        </Button>
      </Link>
      <h1 className="text-4xl font-extrabold italic uppercase mb-2">Pole Position</h1>
      <p className="text-muted-foreground mb-12">Raking pembalap paling populer pilihan komunitas.</p>
      
      <LeaderboardTeaser />
      
      <div className="mt-12 p-8 border border-border rounded-xl bg-muted/30 text-center">
        <p className="text-sm font-medium text-muted-foreground">
          Poin dihitung berdasarkan jumlah download dan share frame masing-masing pembalap.
        </p>
      </div>
    </div>
  );
}
