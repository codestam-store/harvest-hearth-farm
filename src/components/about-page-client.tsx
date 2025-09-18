"use client"

import { motion } from "framer-motion"
import { Heart, Users, Award, Leaf, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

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

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Started with 5 acres and a dream to bring fresh, organic produce to our community.",
    image: "https://maxmimggenurl.web.val.run/small-organic-farm-beginning-with-young-plants-and-farmers"
  },
  {
    year: "2019",
    title: "Organic Certification",
    description: "Achieved full organic certification after rigorous soil testing and practice verification.",
    image: "https://maxmimggenurl.web.val.run/organic-certification-ceremony-with-farmers-and-officials"
  },
  {
    year: "2020",
    title: "Community Growth",
    description: "Launched our CSA program and began hosting farm-to-table dinners for the community.",
    image: "https://maxmimggenurl.web.val.run/community-gathering-at-farm-dinner-table-under-string-lights"
  },
  {
    year: "2021",
    title: "Sustainable Expansion",
    description: "Added solar panels, rainwater harvesting, and expanded to 25 acres of certified organic land.",
    image: "https://maxmimggenurl.web.val.run/solar-panels-and-expanded-organic-farm-with-irrigation-systems"
  },
  {
    year: "2022",
    title: "Restaurant Opening",
    description: "Opened our farm-to-table restaurant, completing the journey from seed to plate.",
    image: "https://maxmimggenurl.web.val.run/rustic-farm-restaurant-opening-day-with-celebration"
  },
  {
    year: "2024",
    title: "Today",
    description: "Serving over 500 families weekly with fresh, organic produce and unforgettable dining experiences.",
    image: "https://maxmimggenurl.web.val.run/thriving-organic-farm-with-restaurant-and-happy-customers"
  }
]

const team = [
  {
    name: "Maria Rodriguez",
    role: "Founder &amp; Head Farmer",
    bio: "With 15 years of agricultural experience, Maria transformed her family&apos;s conventional farm into a certified organic operation.",
    image: "https://maxmimggenurl.web.val.run/female-farmer-maria-in-vegetable-field-holding-fresh-produce",
    specialties: ["Organic Farming", "Soil Health", "Crop Rotation"]
  },
  {
    name: "Chef Isabella Martinez",
    role: "Executive Chef",
    bio: "Isabella brings Michelin-starred experience to our farm kitchen, creating dishes that celebrate seasonal ingredients.",
    image: "https://maxmimggenurl.web.val.run/female-chef-isabella-in-farm-kitchen-preparing-fresh-vegetables",
    specialties: ["Seasonal Cuisine", "Farm-to-Table", "Culinary Arts"]
  },
  {
    name: "James Thompson",
    role: "Sustainability Director",
    bio: "James oversees our renewable energy systems and sustainable farming practices, ensuring we leave a positive impact.",
    image: "https://maxmimggenurl.web.val.run/male-sustainability-director-james-with-solar-panels-and-compost",
    specialties: ["Renewable Energy", "Water Conservation", "Composting"]
  },
  {
    name: "Sarah Johnson",
    role: "Community Coordinator",
    bio: "Sarah connects our farm with the community through educational programs, events, and our CSA program.",
    image: "https://maxmimggenurl.web.val.run/female-coordinator-sarah-with-community-members-at-farm-event",
    specialties: ["Community Outreach", "Education", "Event Planning"]
  }
]

const values = [
  {
    icon: Leaf,
    title: "Environmental Stewardship",
    description: "We believe in farming practices that regenerate the soil, conserve water, and support biodiversity for future generations."
  },
  {
    icon: Heart,
    title: "Community Connection",
    description: "Food brings people together. We create spaces and experiences that strengthen our community bonds."
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "From seed selection to final presentation, we maintain the highest standards in everything we do."
  },
  {
    icon: Users,
    title: "Education &amp; Sharing",
    description: "We share our knowledge and passion for sustainable farming through workshops, tours, and hands-on experiences."
  }
]

export function AboutPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/family-farm-with-barn-fields-and-farmers-working-golden-hour"
            alt="Family farm with barn and fields at golden hour"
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
              <Heart className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Our Story
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                From seed to plate, a journey of passion and purpose
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              What started as a small family farm has grown into a thriving community hub where sustainable agriculture meets exceptional culinary experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                Our Mission
              </h2>
              <p className="text-2xl md:text-3xl font-serif text-primary/80 leading-relaxed">
                &quot;To nourish our community with the freshest, most flavorful organic produce while stewarding the land for future generations.&quot;
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                We believe that good food starts with healthy soil, and healthy soil comes from farming practices that work in harmony with nature. Every decision we make is guided by our commitment to environmental sustainability, community connection, and culinary excellence.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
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
                Our Journey
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Six years of growth, learning, and community building
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20 hidden lg:block" />
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    variants={fadeInUp}
                    className={`flex flex-col lg:flex-row items-center gap-8 ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className="flex-1 lg:max-w-md">
                      <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                        <CardHeader className="space-y-4">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                              <Clock className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-2xl font-serif text-foreground">
                                {item.title}
                              </CardTitle>
                              <p className="text-primary font-bold">{item.year}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline Dot */}
                    <div className="hidden lg:block relative z-10">
                      <div className="h-6 w-6 rounded-full bg-primary border-4 border-background shadow-lg" />
                    </div>

                    {/* Image */}
                    <div className="flex-1 lg:max-w-md">
                      <div className="relative h-64 rounded-lg overflow-hidden organic-shadow">
                        <img 
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                The passionate people behind Harvest &amp; Hearth
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow overflow-hidden">
                    <div className="relative h-64">
                      <img 
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                    </div>
                    
                    <CardHeader className="space-y-3">
                      <div className="text-center">
                        <CardTitle className="text-xl font-serif text-foreground">
                          {member.name}
                        </CardTitle>
                        <p className="text-primary font-serif">{member.role}</p>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {member.bio}
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-bold text-foreground text-sm">Specialties:</h4>
                        <div className="flex flex-wrap gap-1">
                          {member.specialties.map((specialty) => (
                            <span 
                              key={specialty}
                              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-serif"
                            >
                              {specialty}
                            </span>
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

      {/* Values Section */}
      <section className="py-24 bg-muted/30 earth-pattern">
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
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardContent className="p-8 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <value.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground font-serif">{value.title}</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                  Visit Our Farm
                </h2>
                <p className="text-xl text-muted-foreground font-serif">
                  Located in the heart of sustainable farming country
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground font-serif">Address</h3>
                    <p className="text-muted-foreground">
                      1234 Harvest Lane<br />
                      Greenfield Valley, CA 95123
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground font-serif">Hours</h3>
                    <p className="text-muted-foreground">
                      Restaurant: Wed-Sun, 5:00 PM - 9:00 PM<br />
                      Farm Store: Daily, 8:00 AM - 6:00 PM<br />
                      Tours: Weekends, 10:00 AM &amp; 2:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif warm-glow">
                Get Directions
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative">
              <img 
                src="https://maxmimggenurl.web.val.run/aerial-view-of-organic-farm-with-restaurant-and-fields-layout"
                alt="Aerial view of our organic farm"
                className="w-full h-96 object-cover rounded-lg organic-shadow"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-background/20 to-transparent" />
            </motion.div>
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
                Join Our Story
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Become part of our farm-to-table community
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                Visit Us Today
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}