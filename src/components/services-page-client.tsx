"use client"

import { motion } from "framer-motion"
import { Leaf, Sprout, Sun, Droplets, Recycle, Shield } from "lucide-react"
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

const farmingPractices = [
  {
    icon: Leaf,
    title: "Organic Certification",
    description: "All our produce is certified organic, grown without synthetic pesticides, herbicides, or fertilizers.",
    benefits: ["Chemical-free", "Nutrient-rich", "Environmentally safe"],
    image: "https://maxmimggenurl.web.val.run/organic-vegetables-growing-in-rich-soil-with-certification-label"
  },
  {
    icon: Droplets,
    title: "Water Conservation",
    description: "Advanced irrigation systems and rainwater harvesting ensure sustainable water usage.",
    benefits: ["Reduced waste", "Soil preservation", "Sustainable growth"],
    image: "https://maxmimggenurl.web.val.run/drip-irrigation-system-in-vegetable-garden-water-conservation"
  },
  {
    icon: Sun,
    title: "Solar-Powered Operations",
    description: "Our farm operations are powered by renewable solar energy, reducing our carbon footprint.",
    benefits: ["Clean energy", "Carbon neutral", "Cost effective"],
    image: "https://maxmimggenurl.web.val.run/solar-panels-on-farm-building-with-green-fields-in-background"
  },
  {
    icon: Recycle,
    title: "Composting &amp; Recycling",
    description: "Food waste is composted and recycled back into the soil, creating a closed-loop system.",
    benefits: ["Zero waste", "Soil enrichment", "Circular economy"],
    image: "https://maxmimggenurl.web.val.run/compost-bins-and-organic-waste-recycling-on-sustainable-farm"
  },
  {
    icon: Sprout,
    title: "Heirloom Varieties",
    description: "We grow heritage and heirloom varieties to preserve biodiversity and unique flavors.",
    benefits: ["Genetic diversity", "Unique flavors", "Cultural preservation"],
    image: "https://maxmimggenurl.web.val.run/colorful-heirloom-tomatoes-and-vegetables-in-rustic-basket"
  },
  {
    icon: Shield,
    title: "Integrated Pest Management",
    description: "Natural pest control methods using beneficial insects and companion planting.",
    benefits: ["Chemical-free", "Ecosystem balance", "Natural protection"],
    image: "https://maxmimggenurl.web.val.run/beneficial-insects-and-companion-plants-in-organic-garden"
  }
]

const seasonalCycle = [
  {
    season: "Spring",
    months: "March - May",
    activities: ["Soil preparation", "Seed starting", "Early planting"],
    crops: ["Lettuce", "Spinach", "Peas", "Radishes"],
    color: "from-green-400 to-emerald-500"
  },
  {
    season: "Summer",
    months: "June - August", 
    activities: ["Peak growing", "Harvesting", "Pest management"],
    crops: ["Tomatoes", "Peppers", "Corn", "Beans"],
    color: "from-yellow-400 to-orange-500"
  },
  {
    season: "Fall",
    months: "September - November",
    activities: ["Harvest season", "Preservation", "Soil cover"],
    crops: ["Squash", "Pumpkins", "Apples", "Root vegetables"],
    color: "from-orange-400 to-red-500"
  },
  {
    season: "Winter",
    months: "December - February",
    activities: ["Planning", "Equipment maintenance", "Greenhouse growing"],
    crops: ["Kale", "Brussels sprouts", "Winter herbs"],
    color: "from-blue-400 to-indigo-500"
  }
]

export function ServicesPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/lush-organic-farm-with-rows-of-vegetables-and-farmers-working"
            alt="Lush organic farm with rows of vegetables"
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
              <Leaf className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Farm Fresh
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                Sustainable farming practices that nurture the earth
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover how our commitment to organic, sustainable farming practices creates the freshest, most flavorful ingredients for your table.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Farming Practices */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                Our Sustainable Practices
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Every aspect of our farming is designed to work in harmony with nature
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {farmingPractices.map((practice, index) => (
                <motion.div
                  key={practice.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                      <div className="relative h-64 md:h-full">
                        <img 
                          src={practice.image}
                          alt={practice.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                      </div>
                      <div className="p-8 flex flex-col justify-center space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <practice.icon className="h-6 w-6 text-primary" />
                          </div>
                          <h3 className="text-2xl font-bold text-foreground font-serif">{practice.title}</h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{practice.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {practice.benefits.map((benefit) => (
                            <Badge 
                              key={benefit} 
                              variant="secondary" 
                              className="bg-primary/10 text-primary border-primary/20 font-serif"
                            >
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Seasonal Cycle */}
      <section className="py-24 bg-muted/30 paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                Our Seasonal Cycle
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Following nature&apos;s rhythm to bring you the freshest seasonal produce
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {seasonalCycle.map((season, index) => (
                <motion.div
                  key={season.season}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${season.color}`} />
                    <CardHeader className="space-y-4">
                      <div className="text-center">
                        <CardTitle className="text-2xl font-serif text-foreground">{season.season}</CardTitle>
                        <p className="text-sm text-muted-foreground font-serif">{season.months}</p>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <h4 className="font-bold text-foreground">Activities</h4>
                        <ul className="space-y-1">
                          {season.activities.map((activity) => (
                            <li key={activity} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-bold text-foreground">Featured Crops</h4>
                        <div className="flex flex-wrap gap-1">
                          {season.crops.map((crop) => (
                            <Badge 
                              key={crop} 
                              variant="outline" 
                              className="text-xs border-primary/30 text-primary"
                            >
                              {crop}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Farm Stats */}
      <section className="py-24">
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
                Farm by the Numbers
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Our commitment to sustainable farming in measurable impact
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "50+", label: "Varieties Grown", description: "Different fruits &amp; vegetables" },
                { number: "100%", label: "Organic Certified", description: "Chemical-free produce" },
                { number: "25", label: "Acres Farmed", description: "Sustainably managed land" },
                { number: "12", label: "Months Growing", description: "Year-round production" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="text-center space-y-2"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary handwritten-text">
                    {stat.number}
                  </div>
                  <div className="text-lg font-bold text-foreground font-serif">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
                  </div>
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
                Visit Our Farm
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                See our sustainable practices in action with a guided farm tour
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                Book Farm Tour
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}