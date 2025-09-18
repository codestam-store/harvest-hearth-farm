"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Menu, X, Wheat, ChefHat, Leaf, BookOpen, Users, Phone } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const navigation = [
  { name: "Our Menu", href: "/solutions", icon: ChefHat },
  { name: "Farm Fresh", href: "/services", icon: Leaf },
  { name: "Experiences", href: "/industries", icon: Users },
  { name: "Stories", href: "/resources", icon: BookOpen },
  { name: "Our Farm", href: "/about", icon: Wheat },
  { name: "Visit Us", href: "/contact", icon: Phone },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <motion.header 
      className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90 paper-texture"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="absolute inset-0 earth-pattern opacity-5" />
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Harvest &amp; Hearth</span>
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-primary via-accent to-primary/80 flex items-center justify-center warm-glow">
                <Wheat className="h-7 w-7 text-primary-foreground" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-wide text-foreground handwritten-text">
                  Harvest
                </span>
                <span className="text-sm font-serif text-primary tracking-wide">
                  &amp; Hearth
                </span>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <motion.div
                key={item.name}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-2 px-4 py-3 text-sm font-serif font-medium transition-all duration-300 rounded-lg border border-transparent",
                    isActive 
                      ? "text-primary border-primary/30 bg-primary/10 warm-glow" 
                      : "text-muted-foreground hover:text-primary hover:border-primary/20 hover:bg-primary/5"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="tracking-wide">{item.name}</span>
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10"
                      layoutId="activeTab"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Button asChild size="sm" className="hidden sm:inline-flex bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif tracking-wide warm-glow">
              <Link href="/sign-in">
                Reserve Table
              </Link>
            </Button>
          </motion.div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden border border-primary/20 hover:border-primary/40 hover:bg-primary/10 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <motion.div
              animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-primary" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 text-primary" aria-hidden="true" />
              )}
            </motion.div>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <motion.div
        className={cn(
          "lg:hidden relative",
          mobileMenuOpen ? "block" : "hidden"
        )}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0, 
          height: mobileMenuOpen ? "auto" : 0 
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 paper-texture opacity-50" />
        <div className="relative space-y-2 px-6 pb-6 border-t border-primary/20">
          {navigation.map((item, index) => {
            const isActive = pathname === item.href
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-base font-serif font-medium transition-all duration-300 border border-transparent",
                    isActive 
                      ? "bg-primary/10 text-primary border-primary/20 warm-glow" 
                      : "text-muted-foreground hover:bg-primary/5 hover:text-primary hover:border-primary/15"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="tracking-wide">{item.name}</span>
                </Link>
              </motion.div>
            )
          })}
          <div className="pt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navigation.length * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button asChild className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-serif tracking-wide warm-glow">
                <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                  Reserve Table
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.header>
  )
}