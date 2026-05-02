export function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Pilih Pembalap",
      description: "Pilih frame dari roster F1 atau MotoGP favorit kamu. (Marc, Lewis, Lando, you name it!)",
      icon: "🏎️"
    },
    {
      id: 2,
      title: "Snap & Sesuaikan",
      description: "Upload foto terbaikmu atau langsung foto dari kamera hp. Atur posisinya biar pas!",
      icon: "📸"
    },
    {
      id: 3,
      title: "Share ke Sosmed",
      description: "Download dan pamerin ke IG Stories atau Twitter. Buktikan siapa fans paling niat!",
      icon: "📱"
    }
  ];

  return (
    <section className="bg-muted/30 border-y border-border py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Gimana Cara Kerjanya?</h2>
          <p className="text-muted-foreground">Cuma butuh 3 langkah simple buat dapet foto ala photoism bareng idola.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="bg-card p-6 rounded-xl border border-border shadow-sm text-center">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                {step.id}
              </div>
              <h3 className="font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
