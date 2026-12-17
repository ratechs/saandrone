import Layout from "@/components/layout/Layout"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { FloatingElement, ParallaxElement } from "@/components/ui/floating-elements"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { 
  GraduationCap, 
  Target, 
  TrendingUp, 
  Award, 
  Users, 
  Globe,
  Star,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Rocket
} from "lucide-react"

const Students = () => {
  const form = useForm()

  const uniqueFeatures = [
    {
      icon: Target,
      title: "Personalized Learning Paths",
      description: "AI-driven curriculum tailored to your career goals and learning style.",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: Globe,
      title: "Global Industry Exposure",
      description: "Connect with international trainers and real-world projects.",
      gradient: "from-green-500 to-teal-600"
    },
    {
      icon: Award,
      title: "Industry-Recognized Certifications",
      description: "Earn certificates valued by top employers worldwide.",
      gradient: "from-orange-500 to-red-600"
    },
    {
      icon: TrendingUp,
      title: "Career Growth Tracking",
      description: "Monitor your progress with detailed analytics and insights.",
      gradient: "from-purple-500 to-pink-600"
    }
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer at TCS",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b050?w=150&h=150&fit=crop&crop=face",
      content: "Saandrone transformed my career trajectory. The hands-on training and mentorship helped me land my dream job.",
      rating: 5,
      college: "IIT Delhi"
    },
    {
      name: "Rahul Verma",
      role: "Product Manager at Flipkart",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "The entrepreneurship module gave me the confidence to start my own venture. Amazing program!",
      rating: 5,
      college: "NIT Warangal"
    },
    {
      name: "Sneha Patel",
      role: "Data Scientist at Microsoft",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "Best investment in my career. The trainers are world-class and the content is cutting-edge.",
      rating: 5,
      college: "BITS Pilani"
    }
  ]

  const learningPath = [
    { step: 1, title: "Assessment", icon: BookOpen, description: "Skill and aptitude evaluation" },
    { step: 2, title: "Learning", icon: Lightbulb, description: "Personalized curriculum delivery" },
    { step: 3, title: "Practice", icon: Target, description: "Real-world project experience" },
    { step: 4, title: "Growth", icon: Rocket, description: "Career placement support" }
  ]

  const onSubmit = (data: any) => {
    console.log("Student registration data:", data)
    // Handle form submission
  }

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-background to-secondary/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <FloatingElement className="absolute top-20 left-10 text-primary/30" delay={0}>
            <GraduationCap size={60} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-20 right-10 text-secondary/30" delay={1}>
            <Award size={40} />
          </FloatingElement>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
                Shape Your Future
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join thousands of students who've transformed their careers with Saandrone's innovative learning ecosystem
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={15000} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Students Empowered</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={95} suffix="%" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Placement Rate</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={500} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Partner Companies</p>
                </div>
              </div>
              
              <Button size="lg" className="text-lg px-8 py-3">
                Start Your Journey <ChevronRight className="ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Why Saandrone is Unique */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose Saandrone?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience learning like never before with our cutting-edge approach to education
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {uniqueFeatures.map((feature, index) => (
                <ParallaxElement key={index} offset={30 * (index + 1)}>
                  <Card className="glass-card group hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader className="text-center">
                      <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-center">{feature.description}</p>
                    </CardContent>
                  </Card>
                </ParallaxElement>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Learning Journey</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A structured path from assessment to career success
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-4 gap-8">
                {learningPath.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="text-center"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mb-4">
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                      {index < learningPath.length - 1 && (
                        <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-secondary" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
{/*         <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Success Stories</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Hear from students who've transformed their careers with Saandrone
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-bold">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <Badge variant="secondary" className="text-xs mt-1">
                            {testimonial.college}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-1 mt-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Registration Form */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Join Saandrone Today</h2>
                <p className="text-xl text-muted-foreground">
                  Take the first step towards your dream career
                </p>
              </motion.div>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Student Registration</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" {...form.register("firstName")} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" {...form.register("lastName")} />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" {...form.register("email")} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" {...form.register("phone")} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="college">College/University</Label>
                      <Input id="college" {...form.register("college")} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="course">Current Course</Label>
                      <Input id="course" {...form.register("course")} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="interests">Areas of Interest</Label>
                      <Textarea id="interests" {...form.register("interests")} />
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg">
                      Start My Journey
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}

export default Students
