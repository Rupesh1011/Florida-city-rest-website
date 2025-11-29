import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Martinez",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely amazing experience! The shrimp and fries were perfectly cooked and seasoned. The staff was incredibly friendly and the atmosphere was cozy and welcoming. Will definitely be coming back!",
  },
  {
    name: "James Wilson",
    rating: 5,
    date: "1 month ago",
    text: "Best cheeseburger I've had in Florida! The beef is so juicy and the fries are always crispy. Great value for money and the portions are generous. Highly recommend for lunch or dinner.",
  },
  {
    name: "Maria Rodriguez",
    rating: 5,
    date: "3 weeks ago",
    text: "Love this place! The conch and fries are a must-try. The food is always fresh and delicious. Perfect spot for families and tourists. The wheelchair accessibility is also a big plus!",
  },
  {
    name: "David Chen",
    rating: 4,
    date: "1 week ago",
    text: "Great casual dining spot with excellent comfort food. The fried rice with wings combo is fantastic. Quick service and reasonable prices. Only minor thing is it can get busy during lunch hours.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            What Our Guests Say
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-coral mx-auto mb-6" />
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.9</span>
            <span className="text-muted-foreground">out of 5</span>
          </div>
          <p className="text-xl text-muted-foreground">
            Based on hundreds of verified Google reviews
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="card-3d bg-card rounded-2xl p-6 shadow-[var(--shadow-soft)] border border-border animate-fade-in-up hover:shadow-[var(--shadow-medium)] transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
                <img 
                  src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" 
                  alt="Google" 
                  className="w-6 h-6 opacity-60"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
