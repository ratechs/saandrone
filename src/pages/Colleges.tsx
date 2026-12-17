import Layout from "@/components/layout/Layout"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useForm } from "react-hook-form"
import { FloatingElement, ParallaxElement } from "@/components/ui/floating-elements"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { 
  Building2, 
  TrendingUp, 
  Award, 
  Users, 
  Target,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Globe,
  Handshake,
  GraduationCap,
  Star
} from "lucide-react"

const Colleges = () => {
  const form = useForm()

  const benefits = [
    {
      icon: TrendingUp,
      title: "Enhanced Placement Rates",
      description: "Achieve 95%+ placement success with industry-ready graduates",
      stats: "40% increase in placement rates",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      icon: Target,
      title: "Skill Gap Bridging",
      description: "Close the gap between academia and industry requirements",
      stats: "80% skill improvement",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: Award,
      title: "Brand Elevation",
      description: "Position your institution as a leader in modern education",
      stats: "3x brand recognition",
      gradient: "from-purple-500 to-violet-600"
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Track student progress with detailed insights and reports",
      stats: "Real-time monitoring",
      gradient: "from-orange-500 to-red-600"
    }
  ]

  const integrationSteps = [
    {
      step: 1,
      title: "Assessment & Planning",
      description: "We analyze your current curriculum and identify integration opportunities",
      icon: Target
    },
    {
      step: 2,
      title: "Curriculum Integration",
      description: "Seamlessly blend Saandrone modules with your existing programs",
      icon: Building2
    },
    {
      step: 3,
      title: "Faculty Training",
      description: "Comprehensive training for your faculty on new methodologies",
      icon: Users
    },
    {
      step: 4,
      title: "Implementation & Support",
      description: "Full deployment with ongoing support and monitoring",
      icon: CheckCircle
    }
  ]

  const partnerColleges = [
    {
      name: "IIT Delhi",
      students: "500+",
      improvement: "45%",
      logo: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&h=100&fit=crop"
    },
    {
      name: "NIT Warangal",
      students: "300+",
      improvement: "38%",
      logo: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=100&h=100&fit=crop"
    },
    {
      name: "VIT University",
      students: "800+",
      improvement: "52%",
      logo: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=100&h=100&fit=crop"
    },
    {
      name: "BITS Pilani",
      students: "400+",
      improvement: "41%",
      logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=100&h=100&fit=crop"
    }
  ]

  const onSubmit = (data: any) => {
    console.log("College partnership data:", data)
    // Handle form submission
  }

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500/20 via-background to-purple-500/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <FloatingElement className="absolute top-20 left-10 text-blue-500/30" delay={0}>
            <Building2 size={60} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-20 right-10 text-purple-500/30" delay={1}>
            <GraduationCap size={40} />
          </FloatingElement>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                Transform Your Institution
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Partner with Saandrone to create industry-ready graduates and elevate your institution's reputation
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={150} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Partner Institutions</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={95} suffix="%" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Placement Success</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={50000} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Students Trained</p>
                </div>
              </div>
              
              <Button size="lg" className="text-lg px-8 py-3">
                Partner With Us <ArrowRight className="ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Partner With Saandrone?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Unlock unprecedented success for your institution and students
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <ParallaxElement key={index} offset={30 * (index + 1)}>
                  <Card className="glass-card group hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader className="text-center">
                      <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r ${benefit.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <benefit.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-muted-foreground mb-4">{benefit.description}</p>
                      <div className="glass-card px-3 py-1 inline-block">
                        <span className="text-sm font-bold text-primary">{benefit.stats}</span>
                      </div>
                    </CardContent>
                  </Card>
                </ParallaxElement>
              ))}
            </div>
          </div>
        </section>

        {/* Integration Process */}
        <section className="py-20 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">How Saandrone Integrates</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Seamless integration with your existing curriculum and processes
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {integrationSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="text-center"
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                        <step.icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                      {index < integrationSteps.length - 1 && (
                        <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partner Success Stories */}
{/*         <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Partner Success Stories</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Leading institutions trust Saandrone for student success
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {partnerColleges.map((college, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card text-center group hover:scale-105 transition-all duration-300">
                    <CardHeader>
                      <img
                        src={college.logo}
                        alt={college.name}
                        className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                      />
                      <CardTitle className="text-lg">{college.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Students:</span>
                          <span className="font-bold text-primary">{college.students}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Improvement:</span>
                          <span className="font-bold text-green-500">{college.improvement}</span>
                        </div>
                      </div>
                      <div className="flex justify-center mt-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Partnership Form */}
        <section className="py-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Partner With Saandrone</h2>
                <p className="text-xl text-muted-foreground">
                  Transform your institution and create industry-ready graduates
                </p>
              </motion.div>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Partnership Inquiry</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="institutionName">Institution Name</Label>
                      <Input id="institutionName" {...form.register("institutionName")} />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="contactPerson">Contact Person</Label>
                        <Input id="contactPerson" {...form.register("contactPerson")} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Input id="designation" {...form.register("designation")} />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" {...form.register("email")} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" {...form.register("phone")} />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="institutionType">Institution Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select institution type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="engineering">Engineering College</SelectItem>
                          <SelectItem value="management">Management Institute</SelectItem>
                          <SelectItem value="university">University</SelectItem>
                          <SelectItem value="polytechnic">Polytechnic</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="studentStrength">Student Strength</Label>
                        <Input id="studentStrength" type="number" {...form.register("studentStrength")} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" {...form.register("location")} />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="requirements">Specific Requirements</Label>
                      <Textarea id="requirements" {...form.register("requirements")} />
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg">
                      Submit Partnership Request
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

export default Colleges
