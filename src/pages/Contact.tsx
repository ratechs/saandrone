import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import Layout from "@/components/layout/Layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageSquare,
  Users,
  Building,
  User
} from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  category: string
  message: string
}

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>()

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "info@saandrone.com",
      subContent: "support@saandrone.com",
      color: "text-blue-500"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      subContent: "+1 (555) 123-4568",
      color: "text-green-500"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Global Educational Hub",
      subContent: "Tech City, Innovation District",
      color: "text-purple-500"
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Fri: 9:00 AM - 6:00 PM",
      subContent: "Sat: 10:00 AM - 4:00 PM",
      color: "text-orange-500"
    }
  ]

  const categories = [
    { value: "student", label: "Student Inquiry", icon: User },
    { value: "college", label: "College Partnership", icon: Building },
    { value: "parent", label: "Parent Information", icon: Users },
    { value: "trainer", label: "Trainer Application", icon: MessageSquare },
    { value: "general", label: "General Inquiry", icon: Mail }
  ]

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log("Form submitted:", data)
      
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      })
      
      reset()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="min-h-screen py-20">
        {/* Header */}
        <section className="py-12 bg-gradient-to-br from-background to-card/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
                Get in <span className="gradient-text">Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Have questions about our programs? Want to partner with us? 
                We'd love to hear from you and help you on your educational journey.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="glass-card border-glass-border hover-lift text-center h-full">
                    <CardContent className="p-6">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-primary mb-4`}>
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                      <p className="text-muted-foreground text-sm mb-1">{info.content}</p>
                      <p className="text-muted-foreground text-xs">{info.subContent}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="glass-card border-glass-border">
                  <CardHeader>
                    <CardTitle className="text-2xl font-heading">Send us a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      {/* Name and Email */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            {...register("name")}
                            placeholder="Your full name"
                            className={`glass-card ${errors.name ? "border-destructive" : "border-accent/30"}`}
                          />
                          {errors.name && (
                            <p className="text-sm text-destructive">{errors.name.message}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="your.email@example.com"
                            className={`glass-card ${errors.email ? "border-destructive" : "border-accent/30"}`}
                          />
                          {errors.email && (
                            <p className="text-sm text-destructive">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Phone and Category */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            {...register("phone")}
                            placeholder="+1 (555) 123-4567"
                            className="glass-card border-accent/30"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Category *</Label>
                          <Select onValueChange={(value) => setValue("category", value)}>
                            <SelectTrigger className={`glass-card ${errors.category ? "border-destructive" : "border-accent/30"}`}>
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category.value} value={category.value}>
                                  <div className="flex items-center space-x-2">
                                    <category.icon className="h-4 w-4" />
                                    <span>{category.label}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors.category && (
                            <p className="text-sm text-destructive">{errors.category.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          {...register("subject")}
                          placeholder="Brief subject of your inquiry"
                          className={`glass-card ${errors.subject ? "border-destructive" : "border-accent/30"}`}
                        />
                        {errors.subject && (
                          <p className="text-sm text-destructive">{errors.subject.message}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          {...register("message")}
                          placeholder="Tell us more about your inquiry..."
                          rows={5}
                          className={`glass-card resize-none ${errors.message ? "border-destructive" : "border-accent/30"}`}
                        />
                        {errors.message && (
                          <p className="text-sm text-destructive">{errors.message.message}</p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-primary hover:glow transition-all duration-300"
                        size="lg"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Sending...</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <Send className="h-4 w-4" />
                            <span>Send Message</span>
                          </div>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Additional Information */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <Card className="glass-card border-glass-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Quick Response</h3>
                    <p className="text-muted-foreground mb-4">
                      We typically respond to inquiries within 24 hours during business days. 
                      For urgent matters, please call us directly.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Student inquiries: Same day response</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Partnership requests: 2-3 business days</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Technical support: 24/7 available</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-glass-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Alternative Channels</h3>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start glass-card border-accent/30 hover:border-accent">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Live Chat Support
                      </Button>
                      <Button variant="outline" className="w-full justify-start glass-card border-accent/30 hover:border-accent">
                        <Phone className="h-4 w-4 mr-2" />
                        Schedule a Call
                      </Button>
                      <Button variant="outline" className="w-full justify-start glass-card border-accent/30 hover:border-accent">
                        <Mail className="h-4 w-4 mr-2" />
                        WhatsApp Chat
                      </Button>
                    </div>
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

export default Contact