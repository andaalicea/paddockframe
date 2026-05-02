export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-10 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="font-bold italic text-xl mb-2">Pitlane Frames.</p>
        <p className="text-sm text-muted-foreground mb-6">Made by Fans, for Fans. 🏁</p>
        <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Twitter/X</a>
          <a href="#" className="hover:text-foreground">Privacy Policy</a>
          <a href="#" className="hover:text-foreground">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
