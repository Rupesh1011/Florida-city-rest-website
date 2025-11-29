import { 
  UtensilsCrossed, 
  Truck, 
  ShoppingBag, 
  Accessibility, 
  Sun, 
  Moon, 
  IceCream, 
  Bath, 
  Armchair, 
  Calendar, 
  CreditCard, 
  Users, 
  MapPin, 
  ParkingCircle,
  User,
  Baby
} from "lucide-react";

const amenitiesData = [
  {
    title: "Service Options",
    icon: UtensilsCrossed,
    items: ["Dine-in", "Delivery", "Takeaway"],
  },
  {
    title: "Accessibility",
    icon: Accessibility,
    items: [
      "Wheelchair-accessible entrance",
      "Wheelchair-accessible seating",
      "Wheelchair-accessible toilet",
      "Wheelchair-accessible car park",
    ],
  },
  {
    title: "Dining Options",
    icon: Sun,
    items: ["Lunch", "Dinner", "Dessert"],
  },
  {
    title: "Amenities",
    icon: Bath,
    items: ["Toilets"],
  },
  {
    title: "Atmosphere",
    icon: Armchair,
    items: ["Cosy", "Casual"],
  },
  {
    title: "Planning",
    icon: Calendar,
    items: ["Accepts reservations"],
  },
  {
    title: "Payments",
    icon: CreditCard,
    items: ["Credit cards"],
  },
  {
    title: "Offerings",
    icon: IceCream,
    items: ["Small plates", "Comfort food", "Quick bite"],
  },
  {
    title: "Crowd",
    icon: Users,
    items: ["Groups", "Tourists"],
  },
  {
    title: "Children",
    icon: Baby,
    items: ["Good for kids"],
  },
  {
    title: "Parking",
    icon: ParkingCircle,
    items: ["Free of charge street parking", "Free parking lot"],
  },
  {
    title: "Popular For",
    icon: User,
    items: ["Solo dining", "Lunch", "Dinner"],
  },
];

const AmenitiesSection = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Amenities & More
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-coral mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for a comfortable dining experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenitiesData.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="card-3d bg-card rounded-2xl p-6 shadow-[var(--shadow-soft)] border border-border animate-fade-in-up hover:shadow-[var(--shadow-medium)] transition-all duration-300"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
