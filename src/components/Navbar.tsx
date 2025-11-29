import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpeg";

const Navbar = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-40 glass-effect border-b border-border/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo on the left */}
        <Link to="/" className="flex-shrink-0 hover:opacity-80 transition-opacity">
          <img
            src={logo}
            alt="Florida City Restaurant Logo"
            className="h-12 w-12 object-contain"
          />
        </Link>

        {/* Navigation links centered/right */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("featured-dishes")}
            className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
          >
            Contact
          </button>
        </div>

        {/* Reserve button */}
        <button className="hidden md:block px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
          Reserve
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
