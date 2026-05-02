"use client";

import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Driver {
  id: string;
  name: string;
  team: string;
  category: string;
  weighted_score: number;
}

export function LeaderboardTeaser() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTopDrivers() {
      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .order('weighted_score', { ascending: false })
        .limit(3);

      if (data) {
        setDrivers(data);
      }
      setLoading(false);
    }

    fetchTopDrivers();
  }, []);

  return (
    <section className="container mx-auto px-4 py-20 max-w-3xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Top Pole Position</h2>
          <p className="text-muted-foreground mt-2">Pembalap dengan frame paling banyak dipakai minggu ini.</p>
        </div>
        <Link href="/leaderboard" className="text-sm font-semibold text-foreground underline hover:text-muted-foreground">
          Lihat Semua
        </Link>
      </div>
      
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm min-h-[200px]">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground animate-pulse font-bold italic">
            CALIBRATING SENSORS...
          </div>
        ) : drivers.map((driver, index) => (
          <div key={driver.id} className={`flex items-center p-4 ${index !== drivers.length - 1 ? 'border-b border-border' : ''} hover:bg-muted/50 transition-colors`}>
            <div className="w-8 font-bold text-muted-foreground">#{index + 1}</div>
            <div className="w-10 h-10 bg-muted rounded-full mr-4 flex items-center justify-center font-bold text-xs">
              {driver.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-foreground">{driver.name}</h4>
              <p className="text-xs text-muted-foreground">{driver.team} • {driver.category}</p>
            </div>
            <div className="font-bold text-foreground">
              {driver.weighted_score?.toLocaleString() || 0} <span className="text-xs font-normal text-muted-foreground">pts</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
