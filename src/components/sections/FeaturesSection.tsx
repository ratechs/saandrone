import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  TrendingUp, 
  Users, 
  Award,
  Target,
  Lightbulb,
  Globe,
  CheckCircle
} from "lucide-react"

const FeaturesSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Comprehensive Learning",
      description: "Advanced curricula bridging academic knowledge with real-world entrepreneurial skills.",
      color: "text-blue-500"
    },
    {
      icon: TrendingUp,
      title: "Industry-Ready Skills",
      description: "Practical training focused on market demands and emerging industry trends.",
      color: "text-green-500"
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn from seasoned professionals and successful entrepreneurs.",
      color: "text-purple-500"
    },
    {
      icon: Award,
      title: "Recognized Certifications",
      description: "Earn globally recognized certificates that boost your career prospects.",
      color: "text-orange-500"
    },
    {
      icon: Target,
      title: "Personalized Learning",
      description: "Customized learning paths tailored to individual goals and progress.",
      color: "text-red-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Foster creative thinking and innovative problem-solving approaches.",
      color: "text-yellow-500"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Connect with students, educators, and professionals worldwide.",
      color: "text-teal-500"
    },
    {
      icon: CheckCircle,
      title: "Success Tracking",
      description: "Monitor progress with advanced analytics and performance insights.",
      color: "text-indigo-500"
    }
  ]

  const benefits = [
    "Bridge the gap between theoretical knowledge and practical application",
    "Develop entrepreneurial mindset and business acumen",
    "Access to industry experts and successful entrepreneurs",
    "Build a strong professional network for future opportunities",
    "Gain hands-on experience through real-world projects",
    "Enhance employability with market-relevant skills"
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-background to-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Why Choose <span className="gradient-text">Saandrone</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience a revolutionary approach to education that combines academic excellence 
            with entrepreneurial innovation.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-card border-glass-border hover-lift group h-full">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-primary mb-4 group-hover:animate-pulse-glow transition-all duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-6">
              Transform Your Future with Our Platform
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{benefit}</p>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8"
            >
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:glow transition-all duration-300"
              >
                Start Your Journey
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-3xl bg-gradient-glass">
              <div className="grid grid-cols-2 gap-4">
                {/* Mini stats cards */}
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">98%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">4.9</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">500+</div>
                  <div className="text-sm text-muted-foreground">Resources</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection