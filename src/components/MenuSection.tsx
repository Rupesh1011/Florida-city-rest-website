import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import seafoodImage from "@/assets/seafood-dish.jpg";
import steakImage from "@/assets/steak-dish.jpg";
import dessertImage from "@/assets/dessert-dish.jpg";

const menuItems = [
	{
		title: "Fresh Seafood",
		description:
			"Florida's finest catch prepared to perfection with locally sourced ingredients",
		price: "$38",
		image: seafoodImage,
	},
	{
		title: "Premium Steaks",
		description:
			"USDA Prime cuts grilled to your preference with seasonal vegetables",
		price: "$45",
		image: steakImage,
	},
	{
		title: "Tropical Desserts",
		description:
			"Handcrafted sweet creations featuring fresh tropical fruits",
		price: "$12",
		image: dessertImage,
	},
];

const MenuSection = () => {
	return (
		<section id="featured-dishes" className="py-24 px-4 bg-muted/30">
			<div className="max-w-7xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
						Featured Dishes
					</h2>
					<div className="w-20 h-1 bg-gradient-to-r from-primary to-coral mx-auto mb-6" />
					<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
						Taste our most popular signature dishes
					</p>
				</div>

				<div className="grid md:grid-cols-3 gap-8">
					{menuItems.map((item, index) => (
						<div
							key={index}
							className="card-3d bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] border border-border group cursor-pointer"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="relative h-64 overflow-hidden">
								<img
									src={item.image}
									alt={item.title}
									className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							</div>
							<div className="p-6">
								<div className="flex justify-between items-start mb-3">
									<h3 className="font-display text-2xl font-semibold text-foreground">
										{item.title}
									</h3>
									<span className="text-2xl font-bold text-primary">
										{item.price}
									</span>
								</div>
								<p className="text-muted-foreground leading-relaxed">
									{item.description}
								</p>
							</div>
						</div>
					))}
				</div>

				<div className="text-center mt-12">
					<Link to="/menu">
						<Button
							size="lg"
							className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg shadow-[var(--shadow-soft)] transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-medium)]"
						>
							View Full Menu
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
};

export default MenuSection;
