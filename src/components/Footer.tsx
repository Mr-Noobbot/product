import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-primary/10 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Quark Creation
            </div>
            <p className="text-sm text-muted-foreground">
              Transforming ideas into digital masterpieces
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
         
            <span>© 2024 Quark Creation. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
