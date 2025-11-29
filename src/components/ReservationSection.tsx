import { Button } from "@/components/ui/button";

const ReservationSection = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-coral to-secondary opacity-95" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-ocean/20 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
          Reserve Your Table
        </h2>
        <p className="text-xl md:text-2xl mb-10 text-white/95 font-light max-w-2xl mx-auto">
          Join us for an unforgettable dining experience. Book your table today and
          let us create a memorable evening for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 px-10 py-7 text-lg font-semibold shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
          >
            Make a Reservation
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-primary hover:bg-white/20 backdrop-blur-sm px-10 py-7 text-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            Call Us Now
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-white">
            <div className="text-4xl font-bold font-display mb-2">10+</div>
            <div className="text-white/80">Years of Excellence</div>
          </div>
          <div className="text-white">
            <div className="text-4xl font-bold font-display mb-2">50+</div>
            <div className="text-white/80">Menu Items</div>
          </div>
          <div className="text-white">
            <div className="text-4xl font-bold font-display mb-2">4.9★</div>
            <div className="text-white/80">Average Rating</div>
          </div>
          <div className="text-white">
            <div className="text-4xl font-bold font-display mb-2">100K+</div>
            <div className="text-white/80">Happy Guests</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
