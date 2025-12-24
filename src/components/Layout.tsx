import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Feather, Users, Home, PenLine, Heart } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <Feather className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="font-serif text-xl">BeforeWeGo</span>
            </Link>
            
            <nav className="flex items-center gap-1">
              <Link
                to="/"
                className={`px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive("/")
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Home className="w-4 h-4" />
              </Link>
              <Link
                to="/users"
                className={`px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive("/users")
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Users className="w-4 h-4" />
              </Link>
              <Link
                to="/write"
                className={`px-2.5 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1.5 ${
                  isActive("/write")
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <PenLine className="w-4 h-4" />
                <span className="hidden sm:inline">Write</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-8">
        {/* Arrow pointing from center to Write icon in navbar */}
        <img 
          src="/arrow (1).png" 
          alt="arrow pointing to write" 
          className="hidden md:block absolute w-36 h-36 sm:w-40 sm:h-40 opacity-70 hover:opacity-100 transition-opacity pointer-events-none"
          style={{ 
            left: '67%',
            top: '11%',
            transform: 'rotate(-10deg)',
            transformOrigin: 'center'
          }}
        />
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground font-serif italic">
            A quiet space for college memories
          </p>
        </div>
      </footer>

      {/* Built with love by sujal */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="container max-w-6xl mx-auto px-4 pb-4 flex justify-center items-center ">
          <div className="rounded-xl bg-card shadow-soft border border-border/50 px-2 py-1.5 inline-block mx-auto">
            <p className="text-center md:text-lg text-sm font-serif flex items-center justify-center gap-1.5 ">
              <span>Built with</span>
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
              <span>by Sujal</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
