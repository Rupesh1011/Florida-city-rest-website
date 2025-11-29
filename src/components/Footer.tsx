const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">Florida City Restaurant</h3>
            <p className="text-background/80 leading-relaxed">
              Fine dining experience featuring fresh Florida seafood and premium steaks in an elegant coastal atmosphere.
            </p>
          </div>
          <div>
            <h4 className="font-display text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Menu</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Reservations</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">About Us</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-xl">📷</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-xl">🐦</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          <p>&copy; 2024 Florida City Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
