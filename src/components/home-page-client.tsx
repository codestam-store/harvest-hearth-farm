"use client"

import { motion } from "framer-motion"
import { ChevronRight, Wheat, Leaf, Heart, Users, Award, Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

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

export function HomePageClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/rustic-farm-kitchen-with-fresh-vegetables-and-herbs-warm-lighting-wooden-counters"
            alt="Rustic farm kitchen with fresh vegetables and herbs"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/80" />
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
              <div className="relative">
                <Wheat className="h-16 w-16 text-primary floating-animation" />
                <div className="absolute inset-0 h-16 w-16 text-accent/30 floating-animation" style={{ animationDelay: '0.5s' }}>
                  <Wheat className="h-16 w-16" />
                </div>
              </div>
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Harvest &amp; Hearth
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                Where farm-fresh ingredients meet artisan craftsmanship
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience the authentic taste of locally sourced, organic ingredients prepared with time-honored techniques that celebrate the bounty of our earth.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                <Link href="/solutions">
                  Explore Our Menu
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/30 text-primary hover:bg-primary/10 font-serif text-lg px-8 py-3">
                <Link href="/about">
                  Our Story
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Farm Values Section */}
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
                Our Farm Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Every dish tells a story of sustainable farming, artisan craftsmanship, and community connection
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Leaf,
                  title: "Organic &amp; Sustainable",
                  description: "All our ingredients are grown using sustainable farming practices, free from harmful chemicals and pesticides."
                },
                {
                  icon: Heart,
                  title: "Made with Love",
                  description: "Every meal is crafted with passion and care, using traditional techniques passed down through generations."
                },
                {
                  icon: Users,
                  title: "Community Focused",
                  description: "We support local farmers and artisans, creating a network of sustainable food production in our community."
                }
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardContent className="p-8 text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center gentle-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                          <value.icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-foreground font-serif">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes Section */}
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
                Seasonal Favorites
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Discover our chef&apos;s selection of seasonal dishes, crafted from the freshest ingredients
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="space-y-8">
                {[
                  {
                    name: "Heritage Tomato Salad",
                    description: "Fresh heirloom tomatoes with basil, mozzarella, and aged balsamic",
                    price: "$18"
                  },
                  {
                    name: "Farm-Raised Chicken",
                    description: "Free-range chicken with seasonal vegetables and herb butter",
                    price: "$28"
                  },
                  {
                    name: "Artisan Bread Basket",
                    description: "Freshly baked sourdough with house-churned butter and preserves",
                    price: "$12"
                  }
                ].map((dish, index) => (
                  <motion.div
                    key={dish.name}
                    variants={fadeInUp}
                    whileHover={{ x: 10 }}
                    className="flex justify-between items-start p-6 rounded-lg border border-primary/20 bg-card/30 backdrop-blur-sm organic-shadow"
                  >
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground font-serif">{dish.name}</h3>
                      <p className="text-muted-foreground">{dish.description}</p>
                    </div>
                    <span className="text-2xl font-bold text-primary font-serif">{dish.price}</span>
                  </motion.div>
                ))}
                
                <motion.div variants={fadeInUp}>
                  <Button asChild className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif warm-glow">
                    <Link href="/solutions">
                      View Full Menu
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div variants={fadeInUp} className="relative">
                <img 
                  src="https://maxmimggenurl.web.val.run/beautiful-farm-to-table-dish-with-fresh-vegetables-and-herbs-rustic-presentation"
                  alt="Beautiful farm-to-table dish with fresh vegetables"
                  className="w-full h-96 object-cover rounded-lg organic-shadow"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-background/20 to-transparent" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Farm Experience Section */}
      <section className="py-24 bg-muted/30 earth-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp} className="relative">
              <img 
                src="https://maxmimggenurl.web.val.run/organic-farm-with-vegetables-growing-in-rows-golden-hour-lighting"
                alt="Organic farm with vegetables growing in rows"
                className="w-full h-96 object-cover rounded-lg organic-shadow"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/10 to-transparent" />
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                  Visit Our Farm
                </h2>
                <p className="text-xl text-muted-foreground font-serif">
                  Experience where your food comes from with guided farm tours and hands-on workshops
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "Farm Tours",
                    description: "Daily guided tours at 10 AM and 2 PM"
                  },
                  {
                    icon: Wheat,
                    title: "Harvest Experience",
                    description: "Pick your own vegetables and herbs"
                  },
                  {
                    icon: Award,
                    title: "Cooking Classes",
                    description: "Learn to cook with seasonal ingredients"
                  }
                ].map((experience, index) => (
                  <motion.div
                    key={experience.title}
                    variants={fadeInUp}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <experience.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-foreground font-serif">{experience.title}</h3>
                      <p className="text-muted-foreground">{experience.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeInUp}>
                <Button asChild className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif warm-glow">
                  <Link href="/industries">
                    Book Experience
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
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
                What Our Guests Say
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Hear from our community about their farm-to-table experience
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "The freshest ingredients I&apos;ve ever tasted. You can truly taste the difference when food is grown with love and care.",
                  author: "Sarah Johnson",
                  role: "Food Enthusiast"
                },
                {
                  quote: "The farm tour was incredible! Seeing where our food comes from made the dining experience even more special.",
                  author: "Michael Chen",
                  role: "Local Resident"
                },
                {
                  quote: "Every dish tells a story of sustainability and craftsmanship. This is dining with purpose and passion.",
                  author: "Emma Davis",
                  role: "Chef &amp; Critic"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardContent className="p-8 space-y-6">
                      <p className="text-muted-foreground italic leading-relaxed font-serif">
                        &quot;{testimonial.quote}&quot;
                      </p>
                      <div className="space-y-1">
                        <p className="font-bold text-foreground">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 harvest-gradient">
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
                Ready to Taste the Difference?
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Join us for an unforgettable farm-to-table dining experience
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                <Link href="/sign-in">
                  Reserve Your Table
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/30 text-primary hover:bg-primary/10 font-serif text-lg px-8 py-3">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}