import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const menuCategories = [
	{
		category: "Meal",
		items: [
			{ name: "Classic Cheeseburger", price: "$6" },
			{ name: "Double Cheeseburger", price: "$8" },
			{
				name: "Wings & fries",
				price: "$8/$12/$20",
				description: "6/ 10/ 20 pieces",
			},
			{
				name: "Tender & fries",
				price: "$4/$6/$8",
				description: "2/ 4/ 6 pieces",
			},
			{ name: "Fried gizzards", price: "$6" },
			{ name: "Shrimp & fries", price: "$12", description: "8 pieces" },
			{ name: "Conch & fries", price: "$14" },
			{
				name: "Fried rice & 5 wings",
				price: "$12",
				description: "Shrimp/ Beef/ Chicken",
			},
			{ name: "Fish & fries (Tilapia)", price: "$8" },
			{ name: "Fried broccoli / okra", price: "$5" },
			{ name: "Fries", price: "$2" },
			{ name: "Salad", price: "$10", description: "Shrimp/ Chicken" },
		],
	},
	{
		category: "Flavors",
		description: "Available for select items",
		items: [
			{ name: "Regular", isFlavor: true },
			{ name: "BBQ", isFlavor: true },
			{ name: "Hot", isFlavor: true },
			{ name: "Honey", isFlavor: true },
			{ name: "Lemon/ Lime Pepper", isFlavor: true },
			{ name: "Garlic Butter", isFlavor: true },
		],
	},
	{
		category: "Meal Combo",
		items: [
			{
				name: "Chicken & shrimp",
				price: "$15",
				description: "with fries and a large drink",
			},
			{
				name: "Conch & shrimp",
				price: "$20",
				description: "with fries and a large drink",
			},
		],
	},
	{
		category: "Beverage",
		items: [
			{ name: "Classic/ Pink lemonade", description: "Fruit punch Cocktail mix" },
			{ name: "Small", price: "$1.50" },
			{ name: "Large", price: "$3" },
			{ name: "Can Soda", price: "$1" },
		],
	},
	{
		category: "Dessert",
		items: [
			{
				name: "Ice cream",
				price: "$2",
				description: "Vanilla/ Chocolate/ Strawberry",
			},
			{ name: "Brownie & ice cream", price: "$5" },
			{ name: "Banana pudding", price: "$5" },
		],
	},
];

const Menu = () => {
	return (
		<div className="min-h-screen bg-background">
			{/* Header */}
			<header className="sticky top-0 z-50 glass-effect border-b border-border/40">
				<div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
					<Link to="/">
						<Button variant="ghost" className="gap-2">
							<ArrowLeft className="w-4 h-4" />
							Back to Home
						</Button>
					</Link>
					<h1 className="font-display text-2xl font-bold text-foreground">
						Our Menu
					</h1>
					<div className="w-32" />
				</div>
			</header>

			{/* Hero Section */}
			<section className="relative py-20 px-4 overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-coral/10 to-ocean/10" />
				<div className="absolute top-10 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
				<div className="absolute bottom-10 left-10 w-96 h-96 bg-coral/20 rounded-full blur-3xl" />

				<div className="relative max-w-4xl mx-auto text-center">
					<h2 className="font-display text-5xl md:text-7xl font-bold mb-6 text-foreground">
						Full Menu
					</h2>
					<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
						Explore our complete selection of delicious dishes, crafted with the
						finest ingredients
					</p>
				</div>
			</section>

			{/* Menu Content */}
			<section className="py-16 px-4">
				<div className="max-w-6xl mx-auto">
					{menuCategories.map((category, catIndex) => (
						<div
							key={catIndex}
							className="mb-20 animate-fade-in-up"
							style={{ animationDelay: `${catIndex * 0.1}s` }}
						>
							<div className="mb-8">
								<h3 className="font-display text-4xl md:text-5xl font-bold text-foreground border-b-4 border-primary pb-3 inline-block">
									{category.category}
								</h3>
								{category.description && (
									<p className="text-muted-foreground text-sm mt-2">
										{category.description}
									</p>
								)}
							</div>

							{/* Flavors layout - horizontal list */}
							{category.category === "Flavors" ? (
								<div className="flex flex-wrap gap-4">
									{category.items.map((item, itemIndex) => (
										<div
											key={itemIndex}
											className="px-6 py-3 bg-card rounded-lg border border-border text-foreground font-medium hover:bg-primary/10 transition-colors"
										>
											{item.name}
										</div>
									))}
								</div>
							) : category.category === "Beverage" ? (
								/* Beverage layout - compact list */
								<div className="space-y-3">
									{category.items.map((item, itemIndex) => (
										<div
											key={itemIndex}
											className="card-3d bg-card rounded-lg p-4 border border-border"
										>
											<div className="flex justify-between items-center">
												<div>
													<p className="font-semibold text-foreground">
														{item.name}
													</p>
													{item.description && (
														<p className="text-sm text-muted-foreground">
															{item.description}
														</p>
													)}
												</div>
												{item.price && (
													<span className="text-primary font-bold text-lg">
														{item.price}
													</span>
												)}
											</div>
										</div>
									))}
								</div>
							) : (
								/* Standard grid layout for Meal, Combo, Dessert */
								<div className="grid md:grid-cols-2 gap-6">
									{category.items.map((item, itemIndex) => (
										<div
											key={itemIndex}
											className="card-3d bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 group"
										>
											<div className="flex justify-between items-start gap-4 mb-2">
												<h4 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
													{item.name}
												</h4>
												{item.price && (
													<span className="text-2xl font-bold text-primary whitespace-nowrap">
														{item.price}
													</span>
												)}
											</div>
											{item.description && (
												<p className="text-muted-foreground text-sm leading-relaxed">
													{item.description}
												</p>
											)}
										</div>
									))}
								</div>
							)}
						</div>
					))}

					{/* Special callout */}
					<div className="mt-20 p-8 bg-gradient-to-r from-primary/10 to-coral/10 rounded-2xl border-2 border-primary text-center">
						<p className="font-display text-2xl font-bold text-foreground">
							Ask For Week Specials!!
						</p>
					</div>
				</div>
			</section>

			<Footer />
		</div>
	);
};

export default Menu;
