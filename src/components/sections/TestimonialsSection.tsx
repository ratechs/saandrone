import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priyanshi Agarwal",
      role: "Project Associate @cognizant",
      avatar: "/assets/test-1.jpeg",
      rating: 5,
      quote:
        "Saandrone transformed my understanding of technology and entrepreneurship. The mentorship program connected me with industry leaders who guided my startup journey.",
    },
    {
      name: "John A",
      role: "Mechanical Design Engineer",
      avatar: "/assets/test-2.jpeg",
      rating: 5,
      quote:
        "Our partnership with Saandrone has significantly improved our students' industry readiness. The program bridges the gap between academic theory and practical application.",
    },
    {
      name: "Siva Prakash M",
      role: "Software Engineer Full stack",
      avatar: "/assets/test-3.jpeg",
      rating: 5,
      quote:
        "The entrepreneurship modules gave me the confidence to launch my own digital marketing agency. I'm now helping other startups grow their online presence.",
    },
    {
      name: "Mohammed Mubeen",
      role: "Fullstack Developer",
      avatar: "/assets/test-4.jpeg",
      rating: 5,
      quote:
        "Watching my team develop real-world skills through Saandrone has been incredible. We gained confidence and a clear vision for our future career.",
    },
    {
      name: "Ramesh Kanna M",
      role: "Cybersecurity Engineer (L2)",
      avatar: "/assets/test-5.jpeg",
      rating: 5,
      quote:
        "Being part of Saandrone's trainer network has allowed me to impact students globally. The platform provides excellent tools for effective online education.",
    },
    {
      name: "Nowmaan S",
      role: "MERN Stack Developer",
      avatar: "/assets/test-6.jpg",
      rating: 5,
      quote:
        "The business incubation program helped me refine my startup idea and connect with potential investors. Saandrone's network is truly valuable ever, I recommend it.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-card/50 to-background">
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
            What Our Community Says
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from students, educators, parents, and trainers who have
            experienced the transformative power of Saandrone's educational
            platform.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-card border-glass-border hover-lift group h-full">
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <Quote className="h-8 w-8 text-accent mb-4 opacity-50" />

                  {/* Testimonial Text */}
                  <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-3">
                    <Avatar className="border-2 border-accent/20">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                      />
                      <AvatarFallback className="bg-gradient-primary text-white">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 rounded-3xl bg-gradient-glass max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-6">
              Start your journey with Saandrone today and become part of our
              thriving educational community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:glow transition-all duration-300"
              >
                Get Started Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 glass-card border-accent/30 hover:border-accent hover:bg-accent/10 rounded-lg font-semibold transition-all duration-300"
              >
                Learn More
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
