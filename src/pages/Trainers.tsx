import Layout from "@/components/layout/Layout"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useForm } from "react-hook-form"
import { FloatingElement, ParallaxElement } from "@/components/ui/floating-elements"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { 
  Users, 
  Award, 
  TrendingUp, 
  Globe, 
  Target,
  CheckCircle,
  ArrowRight,
  BookOpen,
  DollarSign,
  Star,
  Lightbulb,
  Network,
  Calendar,
  MapPin,
  Code,
  Presentation,
  Briefcase,
  ChevronRight
} from "lucide-react"

const Trainers = () => {
  const form = useForm()

  const trainerBenefits = [
    {
      icon: Award,
      title: "Global Recognition",
      description: "Gain recognition as a certified Saandrone trainer across our global network",
      highlight: "500+ Recognition Partners",
      gradient: "from-yellow-500 to-orange-600"
    },
    {
      icon: Network,
      title: "Expert Empanelment",
      description: "Join our exclusive network of industry-leading professionals",
      highlight: "Elite Network Access",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: Globe,
      title: "Global Exposure",
      description: "Train students worldwide and expand your professional reach",
      highlight: "25+ Countries",
      gradient: "from-green-500 to-teal-600"
    },
    {
      icon: DollarSign,
      title: "Attractive Earnings",
      description: "Competitive compensation with performance-based incentives",
      highlight: "₹50K - ₹2L+ per month",
      gradient: "from-emerald-500 to-green-600"
    }
  ]

  const hallOfFameTrainers = [
    {
      name: "Dr. Rajesh Kumar",
      expertise: ["AI/ML", "Data Science", "Cloud Computing"],
      region: "India",
      rating: 4.9,
      students: 2500,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      achievement: "Top Rated Trainer 2023"
    },
    {
      name: "Sarah Johnson",
      expertise: ["Digital Marketing", "UI/UX Design", "Product Management"],
      region: "USA",
      rating: 4.8,
      students: 1800,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b050?w=150&h=150&fit=crop&crop=face",
      achievement: "Excellence in Innovation"
    },
    {
      name: "Prof. Michael Chen",
      expertise: ["Blockchain", "Cybersecurity", "Software Engineering"],
      region: "Singapore",
      rating: 4.9,
      students: 2200,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      achievement: "Global Impact Award"
    },
    {
      name: "Lisa Anderson",
      expertise: ["Business Analytics", "Financial Technology", "Leadership"],
      region: "UK",
      rating: 4.7,
      students: 1600,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      achievement: "Mentor of the Year"
    }
  ]

  const expertiseAreas = [
    "Artificial Intelligence & Machine Learning",
    "Data Science & Analytics", 
    "Cloud Computing & DevOps",
    "Cybersecurity",
    "Blockchain Technology",
    "Software Development",
    "Mobile App Development",
    "Web Development",
    "Digital Marketing",
    "UI/UX Design",
    "Product Management",
    "Business Analytics",
    "Entrepreneurship",
    "Leadership & Soft Skills",
    "Financial Technology",
    "Internet of Things (IoT)"
  ]

  const registrationSteps = [
    {
      step: 1,
      title: "Application Submission",
      description: "Complete the comprehensive trainer registration form",
      icon: BookOpen
    },
    {
      step: 2,
      title: "Profile Verification",
      description: "Our team verifies your credentials and experience",
      icon: CheckCircle
    },
    {
      step: 3,
      title: "Skills Assessment",
      description: "Undergo technical and soft skills evaluation",
      icon: Target
    },
    {
      step: 4,
      title: "Onboarding & Training",
      description: "Complete Saandrone methodology training and start teaching",
      icon: Users
    }
  ]

  const onSubmit = (data: any) => {
    console.log("Trainer registration data:", data)
    // Handle form submission
  }

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-500/20 via-background to-blue-500/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <FloatingElement className="absolute top-20 left-10 text-purple-500/30" delay={0}>
            <Users size={60} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-20 right-10 text-blue-500/30" delay={1}>
            <Award size={40} />
          </FloatingElement>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
                Join the Saandrone Knowledge Network
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Empower the next generation while building your global reputation as an industry expert
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={500} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Expert Trainers</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={50000} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Students Trained</p>
                </div>
                <div className="glass-card px-6 py-3">
                  <AnimatedCounter end={25} suffix="+" className="text-2xl font-bold text-primary" />
                  <p className="text-sm text-muted-foreground">Countries</p>
                </div>
              </div>
              
              <Button size="lg" className="text-lg px-8 py-3">
                Become a Trainer <ArrowRight className="ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Trainer Benefits */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Join Saandrone?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Unlock unprecedented opportunities for growth, recognition, and impact
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trainerBenefits.map((benefit, index) => (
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
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                        {benefit.highlight}
                      </Badge>
                    </CardContent>
                  </Card>
                </ParallaxElement>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Process */}
        <section className="py-20 bg-gradient-to-br from-purple-500/5 to-blue-500/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">How to Join Our Network</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Simple steps to become a certified Saandrone trainer
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {registrationSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="text-center"
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                        <step.icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                      {index < registrationSteps.length - 1 && (
                        <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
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

        {/* Trainer Hall of Fame */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Trainer Hall of Fame</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Meet our top-performing trainers who are making a global impact
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {hallOfFameTrainers.map((trainer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card group hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader className="text-center">
                      <img
                        src={trainer.image}
                        alt={trainer.name}
                        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                      />
                      <CardTitle className="text-lg">{trainer.name}</CardTitle>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{trainer.region}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {trainer.achievement}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Rating:</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-bold">{trainer.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Students:</span>
                          <span className="font-bold text-primary">{trainer.students.toLocaleString()}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {trainer.expertise.slice(0, 2).map((skill, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {trainer.expertise.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{trainer.expertise.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="py-20 bg-gradient-to-br from-purple-500/10 to-blue-500/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Trainer Registration</h2>
                <p className="text-xl text-muted-foreground">
                  Join our elite network of industry experts and shape the future of education
                </p>
              </motion.div>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Apply to Become a Trainer</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Personal Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" {...form.register("firstName")} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" {...form.register("lastName")} required />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" {...form.register("email")} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" {...form.register("phone")} required />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="country">Country</Label>
                          <Input id="country" {...form.register("country")} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input id="city" {...form.register("city")} required />
                        </div>
                      </div>
                    </div>

                    {/* Professional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Professional Information</h3>
                      <div className="space-y-2">
                        <Label htmlFor="currentRole">Current Role/Designation</Label>
                        <Input id="currentRole" {...form.register("currentRole")} required />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="company">Current Company/Organization</Label>
                        <Input id="company" {...form.register("company")} required />
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="experience">Total Experience (Years)</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="3-5">3-5 years</SelectItem>
                              <SelectItem value="6-10">6-10 years</SelectItem>
                              <SelectItem value="11-15">11-15 years</SelectItem>
                              <SelectItem value="15+">15+ years</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="teachingExperience">Teaching Experience (Years)</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select teaching experience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0-1">0-1 years</SelectItem>
                              <SelectItem value="2-5">2-5 years</SelectItem>
                              <SelectItem value="6-10">6-10 years</SelectItem>
                              <SelectItem value="10+">10+ years</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="education">Highest Education Qualification</Label>
                        <Input id="education" {...form.register("education")} required />
                      </div>
                    </div>

                    {/* Expertise Areas */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Areas of Expertise</h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {expertiseAreas.map((area, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Checkbox id={`expertise-${index}`} {...form.register("expertise")} value={area} />
                            <Label htmlFor={`expertise-${index}`} className="text-sm">
                              {area}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="space-y-2">
                        <Label htmlFor="portfolio">Portfolio/LinkedIn URL</Label>
                        <Input id="portfolio" type="url" {...form.register("portfolio")} />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="availability">Availability (Hours per week)</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select availability" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5-10">5-10 hours</SelectItem>
                            <SelectItem value="11-20">11-20 hours</SelectItem>
                            <SelectItem value="21-30">21-30 hours</SelectItem>
                            <SelectItem value="30+">30+ hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="motivation">Why do you want to join Saandrone?</Label>
                        <Textarea id="motivation" {...form.register("motivation")} required />
                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full" size="lg">
                      Submit Application <ChevronRight className="ml-2" />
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

export default Trainers