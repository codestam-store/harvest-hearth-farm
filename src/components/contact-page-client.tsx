"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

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

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    details: ["Restaurant: (555) 123-4567", "Farm Store: (555) 123-4568"],
    description: "Call for reservations or farm store inquiries"
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@harvesthearthfarm.com", "events@harvesthearthfarm.com"],
    description: "General inquiries and event bookings"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["1234 Harvest Lane", "Greenfield Valley, CA 95123"],
    description: "Come see our farm and restaurant in person"
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Restaurant: Wed-Sun 5-9 PM", "Farm Store: Daily 8 AM-6 PM"],
    description: "Tours available weekends at 10 AM &amp; 2 PM"
  }
]

const faqs = [
  {
    question: "Do I need reservations for the restaurant?",
    answer: "Yes, we highly recommend reservations, especially for weekend dining. You can call us or book online through our reservation system."
  },
  {
    question: "Can I visit the farm without dining?",
    answer: "Absolutely! Our farm store is open daily, and we offer guided tours on weekends. No reservation needed for the farm store."
  },
  {
    question: "Do you accommodate dietary restrictions?",
    answer: "Yes, we can accommodate most dietary restrictions including vegetarian, vegan, and gluten-free options. Please let us know when making your reservation."
  },
  {
    question: "Can I host private events at the farm?",
    answer: "Yes, we offer private dining experiences and can host events for groups of 12-50 people. Contact our events team for more information."
  },
  {
    question: "Do you sell produce directly to customers?",
    answer: "Yes! Our farm store offers fresh, seasonal produce, and we also have a CSA (Community Supported Agriculture) program for weekly deliveries."
  }
]

export function ContactPageClient() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://maxmimggenurl.web.val.run/rustic-farm-entrance-with-wooden-sign-and-welcoming-path"
            alt="Rustic farm entrance with wooden sign"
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
              <MessageSquare className="h-16 w-16 text-primary floating-animation" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground handwritten-text">
                Contact Us
              </h1>
              <p className="text-xl md:text-2xl font-serif text-primary/80 max-w-3xl mx-auto">
                We&apos;d love to hear from you
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re planning a visit, have questions about our farming practices, or want to book an experience, we&apos;re here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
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
                Get in Touch
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
                Multiple ways to connect with our farm family
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow text-center">
                    <CardHeader className="space-y-4">
                      <div className="flex justify-center">
                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center gentle-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                          <info.icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <CardTitle className="text-xl font-serif text-foreground">
                        {info.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="font-bold text-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {info.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-muted/30 paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
          >
            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                  Send Us a Message
                </h2>
                <p className="text-xl text-muted-foreground font-serif">
                  We&apos;ll get back to you within 24 hours
                </p>
              </div>

              <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="font-serif">First Name</Label>
                        <Input 
                          id="firstName" 
                          placeholder="Your first name"
                          className="border-primary/20 focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="font-serif">Last Name</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Your last name"
                          className="border-primary/20 focus:border-primary"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-serif">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your.email@example.com"
                        className="border-primary/20 focus:border-primary"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-serif">Phone (Optional)</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="(555) 123-4567"
                        className="border-primary/20 focus:border-primary"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-serif">Subject</Label>
                      <Input 
                        id="subject" 
                        placeholder="What can we help you with?"
                        className="border-primary/20 focus:border-primary"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message" className="font-serif">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your inquiry..."
                        rows={5}
                        className="border-primary/20 focus:border-primary resize-none"
                      />
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif warm-glow">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-8">
              <div className="relative h-96 rounded-lg overflow-hidden organic-shadow">
                <img 
                  src="https://maxmimggenurl.web.val.run/farm-landscape-with-restaurant-building-and-vegetable-gardens"
                  alt="Farm landscape with restaurant and gardens"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>

              <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                <CardHeader>
                  <CardTitle className="text-xl font-serif text-foreground">
                    Planning Your Visit?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    We recommend calling ahead for restaurant reservations and checking our seasonal hours. Farm tours are available on weekends and can accommodate groups of various sizes.
                  </p>
                  <div className="space-y-2">
                    <p className="font-bold text-foreground">What to Expect:</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        Guided tours of our organic farming operations
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        Fresh produce available at our farm store
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        Seasonal dining experiences in our restaurant
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        Educational workshops and cooking classes
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground handwritten-text">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Quick answers to common questions
              </p>
            </motion.div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.01, x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-primary/20 bg-card/50 backdrop-blur-sm organic-shadow">
                    <CardContent className="p-8 space-y-4">
                      <h3 className="text-lg font-bold text-foreground font-serif">
                        {faq.question}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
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
                Ready to Visit?
              </h2>
              <p className="text-xl text-muted-foreground font-serif">
                Come experience farm-to-table dining at its finest
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif text-lg px-8 py-3 warm-glow">
                Make a Reservation
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}