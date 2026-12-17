import { motion } from "framer-motion"
import Layout from "@/components/layout/Layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  TrendingUp, 
  Lightbulb,
  Target,
  Users,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  Star
} from "lucide-react"
import programImage from "@/assets/program-visual.jpg"

const Programs = () => {
  const programModules = [
    {
      title: "Aptitude Development",
      description: "Enhance logical reasoning, quantitative skills, and analytical thinking capabilities.",
      icon: Target,
      duration: "8 weeks",
      level: "Beginner to Advanced",
      color: "text-blue-500",
      features: [
        "Logical Reasoning & Problem Solving",
        "Quantitative Aptitude & Data Analysis", 
        "Verbal Ability & Communication Skills",
        "Abstract Reasoning & Pattern Recognition"
      ]
    },
    {
      title: "Attitude & Mindset Training",
      description: "Build positive mindset, leadership qualities, and professional attitudes.",
      icon: Users,
      duration: "6 weeks",
      level: "All Levels",
      color: "text-green-500",
      features: [
        "Leadership Development & Team Building",
        "Emotional Intelligence & Self-Awareness",
        "Professional Communication Skills",
        "Stress Management & Resilience Building"
      ]
    },
    {
      title: "Entrepreneurship Fundamentals",
      description: "Learn business basics, startup strategies, and innovation frameworks.",
      icon: Lightbulb,
      duration: "10 weeks",
      level: "Intermediate",
      color: "text-purple-500",
      features: [
        "Business Model Development",
        "Market Research & Analysis",
        "Financial Planning & Investment",
        "Digital Marketing & Brand Building"
      ]
    },
    {
      title: "Industry Skills & Diligence",
      description: "Acquire practical skills and work ethics demanded by modern industries.",
      icon: TrendingUp,
      duration: "12 weeks",
      level: "Advanced",
      color: "text-orange-500",
      features: [
        "Industry-Specific Technical Skills",
        "Project Management & Execution",
        "Quality Assurance & Standards",
        "Professional Ethics & Compliance"
      ]
    }
  ]

  const learningPath = [
    {
      step: 1,
      title: "Assessment & Onboarding",
      description: "Comprehensive skills assessment and personalized learning path creation"
    },
    {
      step: 2,
      title: "Foundation Building",
      description: "Core concepts and fundamental skills development"
    },
    {
      step: 3,
      title: "Practical Application",
      description: "Real-world projects and hands-on experience"
    },
    {
      step: 4,
      title: "Mentorship & Guidance",
      description: "One-on-one sessions with industry experts"
    },
    {
      step: 5,
      title: "Certification & Career Support",
      description: "Recognized certification and job placement assistance"
    }
  ]

  const stats = [
    { number: "500+", label: "Courses Available", icon: BookOpen },
    { number: "95%", label: "Completion Rate", icon: CheckCircle },
    { number: "4.8/5", label: "Average Rating", icon: Star },
    { number: "24/7", label: "Support Available", icon: Clock }
  ]

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-background to-card/50 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
                  Transform Your <span className="gradient-text">Future</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Comprehensive educational programs designed to bridge the gap between 
                  academic knowledge and industry requirements, preparing you for entrepreneurial success.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="glass-card p-4 rounded-xl text-center"
                    >
                      <stat.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold gradient-text">{stat.number}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:glow transition-all duration-300"
                >
                  Explore Programs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="glass-card p-6 rounded-3xl">
                  <img
                    src={programImage}
                    alt="Educational Programs"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Program Modules */}
        <section className="py-20 bg-gradient-to-br from-card/50 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
                Program <span className="gradient-text">Modules</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive learning modules designed to develop essential skills for 
                academic and entrepreneurial success.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {programModules.map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="glass-card border-glass-border hover-lift group h-full">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-primary group-hover:animate-pulse-glow transition-all duration-300">
                          <module.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className="glass-card mb-1">
                            {module.duration}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{module.level}</p>
                        </div>
                      </div>
                      <CardTitle className="text-xl">{module.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6">{module.description}</p>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm">Key Features:</h4>
                        {module.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <Button 
                        className="w-full mt-6 glass-card border-accent/30 hover:border-accent hover:bg-accent/10" 
                        variant="outline"
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-20 bg-gradient-to-br from-background to-card/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
                Your Learning <span className="gradient-text">Journey</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A structured roadmap to guide you from initial assessment to career success.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {learningPath.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} gap-8 mb-12`}>
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-xl animate-pulse-glow">
                        {step.step}
                      </div>
                    </div>
                    
                    {/* Step Content */}
                    <Card className={`glass-card border-glass-border hover-lift flex-1 ${index % 2 === 0 ? 'ml-4' : 'mr-4'}`}>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Connecting Line */}
                  {index < learningPath.length - 1 && (
                    <div className="absolute left-8 top-16 w-px h-12 bg-gradient-to-b from-accent to-accent-secondary opacity-50"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-br from-card/50 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="glass-card p-12 rounded-3xl bg-gradient-glass max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of students who have transformed their careers through 
                  our comprehensive educational programs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-gradient-primary hover:glow transition-all duration-300"
                  >
                    Enroll Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="glass-card border-accent/30 hover:border-accent hover:bg-accent/10"
                  >
                    Download Brochure
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  )
}

export default Programs