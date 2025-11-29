import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">
            Visit Us
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-coral mx-auto mb-5" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're located in the heart of Florida City — drop by or get in touch.
          </p>
        </div>

        {/* Two-column layout: left = contact + form, right = map with floating info */}
        <div className="grid gap-8 md:grid-cols-2 items-start md:items-stretch">
          {/* Left: contact card + feedback form — force height to match map at md+ */}
          <div className="md:col-span-1 flex flex-col md:h-[520px] space-y-6">
            <div className="card-3d bg-card rounded-2xl p-6 border border-border shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-2xl font-semibold mb-3">Contact</h3>
              <p className="text-muted-foreground text-lg mb-3">
                Phone: <a href="tel:+13055550123" className="text-primary hover:underline">(305) 555-0123</a><br />
                Email: <a href="mailto:info@floridacityrestaurant.com" className="text-primary hover:underline">info@floridacityrestaurant.com</a>
              </p>
              <p className="text-sm text-muted-foreground">
                Prefer a reservation or have a question? Send us a message and we’ll get back to you shortly.
              </p>
            </div>

            {/* Feedback form — grow to fill remaining height and scroll if content exceeds */}
            <div className="card-3d bg-card rounded-2xl p-6 border border-border shadow-[var(--shadow-soft)] flex-1 flex flex-col">
              <h3 className="font-display text-2xl font-semibold mb-4">Send us Feedback</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full h-12 px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full h-12 px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={2}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
                  />
                </div>
                <Button size="lg" className="w-full bg-gradient-to-r from-primary to-coral text-white">
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          {/* Right: map with floating info card */}
          <div className="md:col-span-1">
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)]">
              <div className="w-full h-72 md:h-[591px]">
                <iframe
                  title="Florida City Restaurant - Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14409.500057872001!2d-80.51066551284181!3d25.459150299999987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9e776a2333819%3A0x682ed46bba64e423!2sFlorida%20City%20Restaurant!5e0!3m2!1sen!2sin!4v1764412894844!5m2!1sen!2sin"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Floating info card on map */}
              <div className="absolute left-6 bottom-6 bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-5 max-w-sm shadow-lg">
                <h3 className="font-display text-xl font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  123 Coastal Boulevard<br />
                  Florida City, FL 33034
                </p>
                <h4 className="font-medium text-sm mb-1">Hours</h4>
                <p className="text-muted-foreground text-sm">
                  Mon–Thu: 5:00 PM–10:00 PM<br />
                  Fri–Sat: 5:00 PM–11:00 PM<br />
                  Sun: 4:00 PM–9:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;