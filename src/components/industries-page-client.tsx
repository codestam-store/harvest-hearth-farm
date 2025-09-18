"use client"

import { motion } from "framer-motion"
import { Users, Calendar, Clock, MapPin, ChefHat, Camera, Heart } from "lucide-react"
import Link from "next/link"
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

const experiences = [
  {
    title: "Farm-to-Table Dining",
    description: "Enjoy a multi-course meal prepared with ingredients harvested just hours before serving.",
    duration: "3 hours",
    capacity: "2-12 guests",
    price: "$85 per person",
    includes: ["5-course tasting menu", "Wine pairings", "Farm tour", "Recipe cards"],
    image: "https://maxmimggenurl.web.val.run/elegant-farm-to-table-dinner-setup-in-rustic-barn-with-candles",
    icon: ChefHat,
    category: "Dining"
  },
  {
    title: "Harvest Experience",
    description: "Get your hands dirty and harvest your own vegetables, then learn to prepare them.",
    duration: "4 hours",
    capacity: "4-20 guests",
    price: "$65 per person",
    includes: ["Guided harvesting", "Cooking class", "Lunch", "Take-home produce"],
    image: "https://maxmimggenurl.web.val.run/family-harvesting-vegetables-in-organic-farm-garden-baskets",
    icon: Users,
    category: "Hands-on"
  },
  {
    title: "Seasonal Cooking Classes",
    description: "Learn to cook with seasonal ingredients in our outdoor kitchen classroom.",
    duration: "2.5 hours",
    capacity: "6-16 guests",
    price: "$75 per person",
    includes: ["Professional instruction", "All ingredients", "Recipes", "Full meal"],
    image: "https://maxmimggenurl.web.val.run/outdoor-cooking-class-with-chef-and-students-preparing-fresh-vegetables",
    icon: ChefHat,
    category: "Education"
  },
  {
    title: "Farm Photography Workshop",
    description: "Capture the beauty of farm life with professional photography guidance.",
    duration: "3 hours",
    capacity: "4-10 guests",
    price: "$95 per person",
    includes: ["Professional guidance", "Equipment provided", "Editing tips", "Print package"],
    image: "https://maxmimggenurl.web.val.run/photographer-taking-pictures-of-vegetables-and-farm-scenery",
    icon: Camera,
    category: "Creative"
  },
  {
    title: "Private Farm Tours",
    description: "Intimate guided tours of our sustainable farming operations and practices.",
    duration: "1.5 hours",
    capacity: "2-8 guests",
    price: "$35 per person",
    includes: ["Expert guide", "Tasting samples", "Educational materials", "Q&A session"],
    image: "https://maxmimggenurl.web.val.run/small-group-farm-tour-with-guide-explaining-organic-farming-methods",
    icon: MapPin,
    category: "Educational"
  },
  {
    title: "Romantic Farm Dinner",
    description: "Intimate dining experience for couples in our garden pavilion.",
    duration: "2.5 hours",
    capacity: "2 guests",
    price: "$150 per couple",
    includes: ["Private table", "4-course menu", "Wine selection", "Sunset views"],
    image: "https://maxmimggenurl.web.val.run/romantic-dinner-table-for-two-in-garden-pavilion-at-sunset",
    icon: Heart,
    category: "Romance"
  }
]

const upcomingEvents = [
  {
    title: "Spring Planting Festival",
    date: "March 15, 2024",
    time: "10:00 AM - 4:00 PM",
    description: "Celebrate the start of growing season with planting activities, live music, and fresh food.",
    price: "Free admission"
  },
  {
    title: "Summer Harvest Celebration",
    date: "July 20, 2024", 
    time: "5:00 PM - 9:00 PM",
    description: "Join us for an evening of farm-fresh dining, local music, and community celebration.",
    price: "$45 per person"
  },
  {
    title: "Fall Preservation Workshop",
    date: "September 10, 2024",
    time: "1:00 PM - 5:00 PM", 
    description: "Learn traditional preservation techniques including canning, pickling, and fermentation.",
    price: "$65 per person"
  },
  {
    title: "Winter Solstice Dinner",
    date: "December 21, 2024",
    time: "6:00 PM - 10:00 PM",
    description: "A special multi-course dinner celebrating the season with preserved and stored harvest.",
    price: "$95 per person"
  }
]

export function IndustriesPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/group-of-people-enjoying-farm-experience-with-vegetables-and-cooking"
            alt="Group of people enjoying farm experience"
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
              <Users className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Experiences
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                Immersive farm experiences that connect you with the land
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From hands-on harvesting to intimate dining experiences, discover the joy of farm life through our carefully crafted programs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Categories */}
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
                Farm Experiences
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Choose from our variety of immersive experiences designed for all interests and skill levels
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden">
                    <div className="relative h-48">
                      <img 
                        src={experience.image}
                        alt={experience.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary/90 text-primary-foreground font-serif">
                          {experience.category}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                    </div>
                    
                    <CardHeader className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <experience.icon className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle className="text-xl font-serif text-foreground">
                          {experience.title}
                        </CardTitle>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {experience.description}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>{experience.capacity}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-bold text-foreground">Includes:</h4>
                        <ul className="space-y-1">
                          {experience.includes.map((item) => (
                            <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-primary/20">
                        <span className="text-2xl font-bold text-primary font-serif">
                          {experience.price}
                        </span>
                        <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif">
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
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
                Upcoming Events
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Join our seasonal celebrations and special events throughout the year
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardHeader className="space-y-4">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl font-serif text-foreground">
                          {event.title}
                        </CardTitle>
                        <Badge variant="outline" className="border-primary/30 text-primary">
                          {event.price}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                      <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif">
                        Register Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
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
                Guest Experiences
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Hear what our guests say about their farm experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "The harvest experience was incredible! We learned so much about sustainable farming and got to take home the most delicious vegetables.",
                  author: "Jennifer Martinez",
                  experience: "Harvest Experience"
                },
                {
                  quote: "Our romantic farm dinner was magical. The setting was perfect, and every dish was a masterpiece made from ingredients grown right there.",
                  author: "David &amp; Sarah Chen",
                  experience: "Romantic Farm Dinner"
                },
                {
                  quote: "The cooking class exceeded our expectations. The chef was knowledgeable, and we learned techniques we still use at home.",
                  author: "Robert Johnson",
                  experience: "Seasonal Cooking Class"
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
                        <p className="text-sm text-primary font-serif">{testimonial.experience}</p>
                      </div>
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
                Ready for Your Farm Adventure?
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Book your experience today and create lasting memories at our farm
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                <Link href="/contact">
                  Book Experience
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/30 text-primary hover:bg-primary/10 font-serif text-lg px-8 py-3">
                <Link href="/contact">
                  Ask Questions
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}