import Layout from "@/components/layout/Layout"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FloatingElement, ParallaxElement } from "@/components/ui/floating-elements"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { 
  Heart, 
  Shield, 
  TrendingUp, 
  Award, 
  Users, 
  Target,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Globe,
  Star,
  BookOpen,
  Lightbulb,
  Briefcase,
  Home,
  Phone,
  Mail
} from "lucide-react"

const Parents = () => {
  const growthPath = [
    {
      stage: "Foundation",
      icon: BookOpen,
      title: "Skill Assessment & Foundation Building",
      description: "Comprehensive evaluation of your child's strengths and areas for improvement",
      duration: "Month 1-2",
      outcomes: ["Aptitude Assessment", "Learning Style Analysis", "Goal Setting"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      stage: "Development", 
      icon: Lightbulb,
      title: "Core Skill Development",
      description: "Focused training on essential skills for career readiness",
      duration: "Month 3-8",
      outcomes: ["Technical Skills", "Soft Skills", "Leadership Training"],
      color: "from-green-500 to-emerald-500"
    },
    {
      stage: "Application",
      icon: Target,
      title: "Real-world Application",
      description: "Hands-on projects and industry exposure",
      duration: "Month 9-11",
      outcomes: ["Live Projects", "Industry Mentorship", "Portfolio Building"],
      color: "from-orange-500 to-red-500"
    },
    {
      stage: "Success",
      icon: Briefcase,
      title: "Career Launch",
      description: "Placement support and career guidance",
      duration: "Month 12+",
      outcomes: ["Job Placement", "Career Support", "Alumni Network"],
      color: "from-purple-500 to-pink-500"
    }
  ]

  const trustFactors = [
    {
      icon: Shield,
      title: "Certified Programs",
      description: "All our programs are certified by leading industry bodies",
      badge: "ISO 9001:2015"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Recognized by top companies and educational institutions",
      badge: "NASSCOM Partner"
    },
    {
      icon: Users,
      title: "Expert Mentors",
      description: "Learn from industry experts with 10+ years experience",
      badge: "500+ Mentors"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Connect with opportunities across the globe",
      badge: "25+ Countries"
    }
  ]

  const parentFAQs = [
    {
      question: "How does Saandrone ensure my child's career success?",
      answer: "We provide personalized learning paths, industry-relevant skills training, and dedicated placement support. Our 95% placement rate speaks to our commitment to your child's success."
    },
    {
      question: "What is the time commitment required from students?",
      answer: "Our flexible programs are designed to fit alongside regular college curriculum. Students typically spend 8-10 hours per week on Saandrone activities, including online modules and practical sessions."
    },
    {
      question: "How do you track and report my child's progress?",
      answer: "Parents receive monthly progress reports through our dedicated parent portal, including skill assessments, project completions, and mentor feedback. You can track your child's journey in real-time."
    },
    {
      question: "What kind of support do you provide for placements?",
      answer: "We offer comprehensive placement support including resume building, interview preparation, mock interviews, and direct connections with our 500+ partner companies."
    },
    {
      question: "Is the program suitable for all academic backgrounds?",
      answer: "Yes! Our programs are designed for students from all academic backgrounds. We assess each student's unique strengths and create personalized learning paths accordingly."
    },
    {
      question: "What is the fee structure and are there any scholarships available?",
      answer: "We offer flexible payment options and merit-based scholarships. Contact our counselors for detailed fee structure and scholarship opportunities based on your child's profile."
    },
    {
      question: "How do you ensure the quality of trainers and mentors?",
      answer: "All our trainers are industry professionals with minimum 10 years of experience. They undergo rigorous selection and regular training to maintain the highest quality standards."
    },
    {
      question: "Can parents be involved in the learning process?",
      answer: "Absolutely! We encourage parent involvement through regular updates, parent-mentor meetings, and access to the parent portal where you can monitor progress and communicate with mentors."
    }
  ]

  const successMetrics = [
    { label: "Students Placed", value: 15000, suffix: "+" },
    { label: "Average Salary Increase", value: 180, suffix: "%" },
    { label: "Parent Satisfaction", value: 98, suffix: "%" },
    { label: "Industry Partners", value: 500, suffix: "+" }
  ]

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-500/20 via-background to-purple-500/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <FloatingElement className="absolute top-20 left-10 text-pink-500/30" delay={0}>
            <Heart size={60} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-20 right-10 text-purple-500/30" delay={1}>
            <Home size={40} />
          </FloatingElement>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6">
                Your Child's Success, Our Priority
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Partner with Saandrone to give your child the competitive edge they need for a successful career
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {successMetrics.map((metric, index) => (
                  <div key={index} className="glass-card px-6 py-3">
                    <AnimatedCounter 
                      end={metric.value} 
                      suffix={metric.suffix} 
                      className="text-2xl font-bold text-primary" 
                    />
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
              
              <Button size="lg" className="text-lg px-8 py-3">
                Secure Your Child's Future <ArrowRight className="ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Growth Path Visualization */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Child's Growth Journey</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A structured path from skill assessment to career success
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {growthPath.map((stage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <Card className="glass-card h-full group hover:scale-105 transition-all duration-300">
                      <CardHeader className="text-center">
                        <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r ${stage.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <stage.icon className="w-8 h-8 text-white" />
                        </div>
                        <Badge variant="secondary" className="mb-2">{stage.duration}</Badge>
                        <CardTitle className="text-xl">{stage.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 text-center">{stage.description}</p>
                        <div className="space-y-2">
                          {stage.outcomes.map((outcome, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              <span className="text-sm">{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Trust Building Section */}
        <section className="py-20 bg-gradient-to-br from-pink-500/5 to-purple-500/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Parents Trust Saandrone</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Certified programs, industry recognition, and proven results
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trustFactors.map((factor, index) => (
                <ParallaxElement key={index} offset={30 * (index + 1)}>
                  <Card className="glass-card text-center group hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <factor.icon className="w-8 h-8 text-white" />
                      </div>
                      <Badge className="mb-2">{factor.badge}</Badge>
                      <CardTitle className="text-lg">{factor.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{factor.description}</p>
                    </CardContent>
                  </Card>
                </ParallaxElement>
              ))}
            </div>
          </div>
        </section>

        {/* Recognition & Affiliations */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Recognitions & Affiliations</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Trusted by leading organizations and institutions worldwide
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-xl text-center">Industry Partnerships</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-yellow-500" />
                        <span>NASSCOM Strategic Partner</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-yellow-500" />
                        <span>Microsoft Gold Partner</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-yellow-500" />
                        <span>Google Education Partner</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-yellow-500" />
                        <span>AWS Training Partner</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-xl text-center">Certifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span>ISO 9001:2015 Certified</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span>AICTE Approved Programs</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span>UGC Recognized</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span>NABET Accredited</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-xl text-center">CSR Collaborations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span>TCS Foundation</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span>Infosys Foundation</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span>Wipro Cares</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span>HCL Foundation</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Parent FAQ */}
        <section className="py-20 bg-gradient-to-br from-pink-500/5 to-purple-500/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Get answers to common questions from concerned parents
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Accordion type="single" collapsible className="space-y-4">
                  {parentFAQs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="glass-card px-6 border-none">
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-semibold">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pt-2">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact & Support */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Still Have Questions?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our parent counselors are here to help you make the best decision for your child
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-card text-center group hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Phone className="w-12 h-12 mx-auto text-primary mb-4" />
                    <CardTitle>Call Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">Speak with our parent counselors</p>
                    <Button variant="outline" className="w-full">
                      +91 98765 43210
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Card className="glass-card text-center group hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <Mail className="w-12 h-12 mx-auto text-primary mb-4" />
                    <CardTitle>Email Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">Get detailed information via email</p>
                    <Button variant="outline" className="w-full">
                      parents@saandrone.com
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <Card className="glass-card text-center group hover:scale-105 transition-all duration-300">
                  <CardHeader>
                    <BarChart3 className="w-12 h-12 mx-auto text-primary mb-4" />
                    <CardTitle>Schedule Demo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">See our platform in action</p>
                    <Button className="w-full">
                      Book Free Demo
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}

export default Parents