const AboutSection = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-coral" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nestled in the heart of Florida, Florida City Restaurant has been serving
              exceptional cuisine for over a decade. Our passion is creating memorable dining
              experiences that celebrate fresh, local ingredients and innovative culinary techniques.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From our signature seafood dishes featuring the freshest catch to our perfectly
              grilled steaks, every plate is crafted with care and attention to detail. Our
              commitment to excellence has made us a beloved destination for both locals and
              visitors alike.
            </p>
          </div>
          <div className="relative">
            <div className="card-3d bg-card rounded-2xl shadow-[var(--shadow-medium)] p-8 border border-border">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-coral flex items-center justify-center flex-shrink-0 shadow-[var(--shadow-glow)]">
                    <span className="text-2xl">🌟</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Award Winning</h3>
                    <p className="text-muted-foreground">
                      Recognized for culinary excellence and outstanding service
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-ocean-dark flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-2xl">🌊</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Fresh & Local</h3>
                    <p className="text-muted-foreground">
                      Sourcing the finest ingredients from local Florida waters and farms
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-2xl">👨‍🍳</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Expert Chefs</h3>
                    <p className="text-muted-foreground">
                      Led by experienced culinary masters passionate about their craft
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
