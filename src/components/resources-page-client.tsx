"use client"

import { motion } from "framer-motion"
import { BookOpen, Calendar, User, ArrowRight, Tag, Clock } from "lucide-react"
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

const featuredStories = [
  {
    title: "The Journey to Organic Certification",
    excerpt: "Discover how we transformed our conventional farm into a certified organic operation over three years of dedication and hard work.",
    author: "Maria Rodriguez",
    role: "Head Farmer",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Farming",
    image: "https://maxmimggenurl.web.val.run/farmer-holding-organic-certification-document-in-vegetable-field",
    featured: true
  },
  {
    title: "Preserving Heirloom Varieties",
    excerpt: "Why we choose to grow heritage seeds and how these ancient varieties connect us to agricultural history.",
    author: "James Thompson",
    role: "Seed Keeper",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Heritage",
    image: "https://maxmimggenurl.web.val.run/colorful-heirloom-tomatoes-and-seeds-on-wooden-table",
    featured: true
  },
  {
    title: "From Soil to Plate: A Day in the Life",
    excerpt: "Follow a single tomato from seed to harvest to your dinner plate, and meet the people who make it possible.",
    author: "Chef Isabella Martinez",
    role: "Executive Chef",
    date: "March 5, 2024",
    readTime: "10 min read",
    category: "Process",
    image: "https://maxmimggenurl.web.val.run/chef-preparing-fresh-tomatoes-from-garden-to-plate-process",
    featured: true
  }
]

const recentStories = [
  {
    title: "Building Our Solar-Powered Greenhouse",
    excerpt: "How renewable energy is helping us extend our growing season while reducing our carbon footprint.",
    author: "David Kim",
    role: "Sustainability Manager",
    date: "February 28, 2024",
    readTime: "5 min read",
    category: "Sustainability",
    image: "https://maxmimggenurl.web.val.run/solar-panels-on-greenhouse-with-plants-growing-inside"
  },
  {
    title: "Community Supported Agriculture: Our CSA Program",
    excerpt: "Learn about our Community Supported Agriculture program and how it connects families directly to their food source.",
    author: "Sarah Johnson",
    role: "Community Coordinator",
    date: "February 25, 2024",
    readTime: "7 min read",
    category: "Community",
    image: "https://maxmimggenurl.web.val.run/families-picking-up-csa-boxes-filled-with-fresh-vegetables"
  },
  {
    title: "The Art of Composting",
    excerpt: "Master the science and art of turning kitchen scraps and farm waste into black gold for our soil.",
    author: "Michael Brown",
    role: "Soil Specialist",
    date: "February 20, 2024",
    readTime: "6 min read",
    category: "Education",
    image: "https://maxmimggenurl.web.val.run/compost-pile-with-rich-dark-soil-and-earthworms"
  },
  {
    title: "Seasonal Eating: Spring&apos;s First Harvest",
    excerpt: "Celebrate the arrival of spring with early greens, herbs, and the joy of fresh seasonal eating.",
    author: "Chef Isabella Martinez",
    role: "Executive Chef",
    date: "February 15, 2024",
    readTime: "4 min read",
    category: "Seasonal",
    image: "https://maxmimggenurl.web.val.run/fresh-spring-greens-and-herbs-in-wicker-basket"
  },
  {
    title: "Water Conservation on the Farm",
    excerpt: "Innovative irrigation techniques and rainwater harvesting systems that help us use every drop wisely.",
    author: "Lisa Chen",
    role: "Water Management",
    date: "February 10, 2024",
    readTime: "8 min read",
    category: "Conservation",
    image: "https://maxmimggenurl.web.val.run/drip-irrigation-system-and-rainwater-collection-tanks"
  },
  {
    title: "The Pollinator Garden Project",
    excerpt: "Creating habitat for bees, butterflies, and beneficial insects that help our crops thrive naturally.",
    author: "Emma Davis",
    role: "Biodiversity Coordinator",
    date: "February 5, 2024",
    readTime: "5 min read",
    category: "Biodiversity",
    image: "https://maxmimggenurl.web.val.run/colorful-wildflower-garden-with-bees-and-butterflies"
  }
]

const categories = [
  { name: "All Stories", count: 24 },
  { name: "Farming", count: 8 },
  { name: "Sustainability", count: 6 },
  { name: "Community", count: 4 },
  { name: "Education", count: 3 },
  { name: "Seasonal", count: 2 },
  { name: "Heritage", count: 1 }
]

export function ResourcesPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/person-writing-in-journal-surrounded-by-vegetables-and-farm-tools"
            alt="Person writing in journal surrounded by vegetables"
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
              <BookOpen className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Stories
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                Tales from the field, kitchen, and community
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover the stories behind our sustainable farming practices, seasonal recipes, and the people who make our farm-to-table journey possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Stories */}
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
                Featured Stories
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Our most popular and impactful stories from the farm
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredStories.map((story, index) => (
                <motion.div
                  key={story.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden group cursor-pointer">
                    <div className={`relative ${index === 0 ? "h-80" : "h-48"}`}>
                      <img 
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary/90 text-primary-foreground font-serif">
                          {story.category}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                    </div>
                    
                    <CardHeader className={`space-y-4 ${index === 0 ? "p-8" : "p-6"}`}>
                      <CardTitle className={`font-serif text-foreground group-hover:text-primary transition-colors ${index === 0 ? "text-2xl" : "text-xl"}`}>
                        {story.title}
                      </CardTitle>
                      <p className={`text-muted-foreground leading-relaxed ${index === 0 ? "text-lg" : ""}`}>
                        {story.excerpt}
                      </p>
                    </CardHeader>
                    
                    <CardContent className={`space-y-4 ${index === 0 ? "px-8 pb-8" : "px-6 pb-6"}`}>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{story.author}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{story.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{story.readTime}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-primary font-serif">{story.role}</span>
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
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

      {/* Recent Stories with Sidebar */}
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
                Recent Stories
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Stay updated with our latest farm adventures and insights
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Stories Grid */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {recentStories.map((story, index) => (
                    <motion.div
                      key={story.title}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.02, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden group cursor-pointer">
                        <div className="relative h-48">
                          <img 
                            src={story.image}
                            alt={story.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="bg-background/90 text-foreground font-serif">
                              {story.category}
                            </Badge>
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                        </div>
                        
                        <CardHeader className="space-y-3">
                          <CardTitle className="text-lg font-serif text-foreground group-hover:text-primary transition-colors">
                            {story.title}
                          </CardTitle>
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            {story.excerpt}
                          </p>
                        </CardHeader>
                        
                        <CardContent className="space-y-3">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{story.author}</span>
                            <span>{story.readTime}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-primary font-serif">{story.date}</span>
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0 text-sm">
                              Read More
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <motion.div variants={fadeInUp} className="space-y-8">
                  {/* Categories */}
                  <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg font-serif text-foreground flex items-center gap-2">
                        <Tag className="h-5 w-5" />
                        Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {categories.map((category) => (
                        <Button
                          key={category.name}
                          variant="ghost"
                          className="w-full justify-between text-left font-serif hover:bg-primary/10 hover:text-primary"
                        >
                          <span>{category.name}</span>
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            {category.count}
                          </Badge>
                        </Button>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Newsletter Signup */}
                  <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg font-serif text-foreground">
                        Stay Updated
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Get our latest stories and farm updates delivered to your inbox.
                      </p>
                      <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif">
                        Subscribe
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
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
                Share Your Story
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Have a farm experience or recipe to share? We&apos;d love to hear from you.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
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