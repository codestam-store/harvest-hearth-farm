"use client"

import { motion } from "framer-motion"
import { ChefHat, Clock, Leaf, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const menuCategories = [
  {
    title: "Farm Fresh Starters",
    description: "Begin your culinary journey with our seasonal appetizers",
    items: [
      {
        name: "Heritage Tomato Bruschetta",
        description: "Heirloom tomatoes, fresh basil, aged balsamic on artisan sourdough",
        price: "$16",
        dietary: ["Vegetarian", "Organic"],
        prepTime: "15 min"
      },
      {
        name: "Seasonal Vegetable Platter",
        description: "Daily selection of farm vegetables with house-made hummus and herb oil",
        price: "$18",
        dietary: ["Vegan", "Gluten-Free"],
        prepTime: "10 min"
      },
      {
        name: "Artisan Cheese Board",
        description: "Local cheeses with honeycomb, seasonal fruits, and walnut bread",
        price: "$22",
        dietary: ["Vegetarian"],
        prepTime: "12 min"
      }
    ]
  },
  {
    title: "Hearty Main Courses",
    description: "Satisfying dishes crafted from the finest local ingredients",
    items: [
      {
        name: "Free-Range Roasted Chicken",
        description: "Herb-crusted chicken with roasted root vegetables and pan gravy",
        price: "$28",
        dietary: ["Gluten-Free", "Local"],
        prepTime: "35 min"
      },
      {
        name: "Grass-Fed Beef Tenderloin",
        description: "Grilled tenderloin with seasonal mushrooms and red wine reduction",
        price: "$38",
        dietary: ["Local", "Organic"],
        prepTime: "25 min"
      },
      {
        name: "Wild-Caught Salmon",
        description: "Pan-seared salmon with quinoa pilaf and lemon herb butter",
        price: "$32",
        dietary: ["Gluten-Free", "Omega-3"],
        prepTime: "20 min"
      },
      {
        name: "Harvest Vegetable Risotto",
        description: "Creamy arborio rice with seasonal vegetables and parmesan",
        price: "$24",
        dietary: ["Vegetarian", "Organic"],
        prepTime: "30 min"
      }
    ]
  },
  {
    title: "Garden Fresh Salads",
    description: "Crisp, vibrant salads featuring our garden&apos;s best produce",
    items: [
      {
        name: "Farm Greens Salad",
        description: "Mixed greens, cherry tomatoes, cucumber, with herb vinaigrette",
        price: "$14",
        dietary: ["Vegan", "Gluten-Free"],
        prepTime: "8 min"
      },
      {
        name: "Roasted Beet &amp; Goat Cheese",
        description: "Roasted beets, creamy goat cheese, candied walnuts, arugula",
        price: "$18",
        dietary: ["Vegetarian", "Gluten-Free"],
        prepTime: "12 min"
      },
      {
        name: "Quinoa Power Bowl",
        description: "Quinoa, roasted vegetables, avocado, tahini dressing",
        price: "$20",
        dietary: ["Vegan", "Protein-Rich"],
        prepTime: "15 min"
      }
    ]
  },
  {
    title: "Sweet Endings",
    description: "Delightful desserts made with seasonal fruits and artisan techniques",
    items: [
      {
        name: "Seasonal Fruit Tart",
        description: "Buttery pastry with vanilla custard and fresh seasonal fruits",
        price: "$12",
        dietary: ["Vegetarian"],
        prepTime: "10 min"
      },
      {
        name: "Farm Honey Ice Cream",
        description: "House-made ice cream with local honey and candied lavender",
        price: "$10",
        dietary: ["Vegetarian", "Local"],
        prepTime: "5 min"
      },
      {
        name: "Dark Chocolate Mousse",
        description: "Rich chocolate mousse with berry compote and mint",
        price: "$14",
        dietary: ["Vegetarian", "Gluten-Free"],
        prepTime: "8 min"
      }
    ]
  }
]

export function SolutionsPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/beautiful-farm-to-table-restaurant-interior-with-fresh-ingredients-displayed"
            alt="Beautiful farm-to-table restaurant interior"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex justify-center"
            >
              <ChefHat className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Our Menu
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                Seasonal dishes crafted from the finest local ingredients
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Every dish on our menu tells a story of sustainable farming, artisan craftsmanship, and the celebration of seasonal flavors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-20"
          >
            {menuCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={fadeInUp}
                className="space-y-12"
              >
                <div className="text-center space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                    {category.title}
                  </h2>
                  <p className="text-xl text-muted-foreground font-serif max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.02, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow hover:border-primary/40 transition-all duration-300">
                        <CardHeader className="space-y-4">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-xl font-serif text-foreground">
                              {item.name}
                            </CardTitle>
                            <span className="text-2xl font-bold text-primary font-serif">
                              {item.price}
                            </span>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{item.prepTime}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.dietary.map((diet) => (
                              <Badge 
                                key={diet} 
                                variant="secondary" 
                                className="bg-primary/10 text-primary border-primary/20 font-serif"
                              >
                                {diet}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-24 bg-muted/30 paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center space-y-16"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                What Makes Us Special
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Our commitment to quality and sustainability in every dish
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Leaf,
                  title: "100% Organic",
                  description: "All ingredients are certified organic and sourced from local farms within 50 miles"
                },
                {
                  icon: Heart,
                  title: "Made with Love",
                  description: "Every dish is prepared with care using traditional techniques and family recipes"
                },
                {
                  icon: Star,
                  title: "Seasonal Menu",
                  description: "Our menu changes with the seasons to showcase the freshest ingredients available"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardContent className="p-8 text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center gentle-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                          <feature.icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-foreground font-serif">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                Ready to Experience Our Menu?
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Reserve your table today and taste the difference of farm-fresh dining
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                Reserve Your Table
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}