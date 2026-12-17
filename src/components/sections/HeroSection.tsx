import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { FloatingElement } from "@/components/ui/floating-elements"
import { ArrowRight, Users, GraduationCap, Award, Globe } from "lucide-react"
import heroImage from "@/assets/hero-bg.jpg"

const HeroSection = () => {
  const stats = [
    { number: 1200, suffix: "+", label: "Students Empowered", icon: Users },
    { number: 45, suffix: "+", label: "Expert Trainers", icon: GraduationCap },
    { number: 25, suffix: "+", label: "Partner Institutions", icon: Award },
    { number: 15, suffix: "+", label: "Countries Reached", icon: Globe }
  ]

  const ctaButtons1 = [
    { label: "For Students", href: "/students", variant: "default" as const },
    { label: "For Colleges", href: "/colleges", variant: "outline" as const },
  ]
  const ctaButtons2 = [
    { label: "For Parents", href: "/parents", variant: "outline" as const },
    { label: "For Trainers", href: "/trainers", variant: "outline" as const }
  ]

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-20 animated-bg"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Floating Elements */}
      <FloatingElement className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl" delay={0}>
        <div></div>
      </FloatingElement>
      <FloatingElement className="absolute top-40 right-20 w-32 h-32 bg-primary-glow/20 rounded-full blur-xl" delay={1}>
        <div></div>
      </FloatingElement>
      <FloatingElement className="absolute bottom-32 left-20 w-24 h-24 bg-accent-secondary/20 rounded-full blur-xl" delay={2}>
        <div></div>
      </FloatingElement>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight"
              >
                Empowering{" "}
                <span className="gradient-text">Educational</span>{" "}
                Excellence
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-2xl"
              >
                Bridging the gap between academic learning and entrepreneurial success. 
                Transform your potential into real-world impact.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {ctaButtons1.map((button, index) => (
                <Button
                  key={button.label}
                  variant={button.variant}
                  size="lg"
                  className={`group hover-lift transition-all duration-300 ${
                    button.variant === "outline" 
                      ? "bg-gradient-primary hover:glow" 
                      : "glass-card border-accent/30 hover:border-accent hover:bg-accent/10"
                  }`}
                >
                  {button.label}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {ctaButtons2.map((button, index) => (
                <Button
                  key={button.label}
                  variant={button.variant}
                  size="lg"
                  className={`group hover-lift transition-all duration-300 ${
                    button.variant === "outline" 
                      ? "bg-gradient-primary hover:glow" 
                      : "glass-card border-accent/30 hover:border-accent hover:bg-accent/10"
                  }`}
                >
                  {button.label}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="glass-card p-4 rounded-xl hover-lift">
                  <div className="flex items-center space-x-2 mb-2">
                    <stat.icon className="h-5 w-5 text-accent" />
                    <AnimatedCounter
                      end={stat.number}
                      suffix={stat.suffix}
                      className="text-2xl font-bold gradient-text"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              {/* Main image container */}
              <div className="glass-card p-8 rounded-3xl bg-gradient-glass">
                <img
                  src={heroImage}
                  alt="Modern Education Technology"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
              
              {/* Floating achievement badges */}
              <FloatingElement 
                className="absolute -top-4 -right-4 glass-card p-4 rounded-xl"
                delay={0.5}
              >
                <div className="flex items-center space-x-2">
                  <Award className="h-6 w-6 text-accent" />
                  <div>
                    <p className="text-sm font-semibold">Top Rated</p>
                    <p className="text-xs text-muted-foreground">Platform</p>
                  </div>
                </div>
              </FloatingElement>

              <FloatingElement 
                className="absolute -bottom-4 -left-4 glass-card p-4 rounded-xl"
                delay={1.5}
              >
                <div className="flex items-center space-x-2">
                  <Globe className="h-6 w-6 text-accent-secondary" />
                  <div>
                    <p className="text-sm font-semibold">Global</p>
                    <p className="text-xs text-muted-foreground">Network</p>
                  </div>
                </div>
              </FloatingElement>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection