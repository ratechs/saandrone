import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Target,
  Eye,
  Users,
  Award,
  Globe,
  BookOpen,
  Linkedin,
  Mail,
} from "lucide-react";
import teamImage from "@/assets/team-hero.jpg";

const About = () => {
  const visionMission = [
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To become the world's leading platform that bridges academic excellence with entrepreneurial innovation, creating a new generation of leaders who can transform industries and communities.",
      color: "text-blue-500",
    },
    {
      icon: Target,
      title: "Our Mission",
      description:
        "Empowering students, educators, and institutions with comprehensive programs that integrate theoretical knowledge with practical entrepreneurial skills, fostering innovation and career readiness.",
      color: "text-green-500",
    },
  ];

  const coreTeam = [
    {
      name: "Thameem Ansari KA",
      role: "Saandrone",
      bio: "HR Professional with 23+ years of Global HR practises, Tech Enthusiast, Passionate Career mentor & Blogger  ",
      avatar: "/assets/team-1.jpg",
      achievements: ["IIM Raipur", "EdTech Pioneer", "Startup Mentor"],
      linkedin: "https://www.linkedin.com/in/tactic-guide-thameem-ansari/",
      email: "thameem@saandrone.com",
    },
    {
      name: "Mohamed Qifayathullah K",
      role: "Saandrone",
      bio: "Expert in curriculum design with experience at leading business schools and corporate training.",
      avatar: "/assets/team-2.jpg",
      achievements: [
        "Tech Entrepreneur",
        "Fire & Safety Industry Leader",
        "JCI Certified Trainer",
      ],
      linkedin: "https://www.linkedin.com/in/qifayath/",
      email: "qifayath@saandrone.com",
    },
    {
      name: "Mohammed Aslum M",
      role: "Saandrone",
      bio: "Former tech lead at major EdTech companies, specializing in scalable learning platforms.",
      avatar: "/assets/team-4.png",
      achievements: [
        "Purpose Coach",
        "Career Counselor",
        "Innovation & Corporate Entrepreneurship",
      ],
      linkedin: "https://www.linkedin.com/in/aslumulsa/",
      email: "aslum@saandrone.com",
    },
    // {
    //   name: "Meera Gupta",
    //   role: "Director of Partnerships",
    //   bio: "Expert in building strategic partnerships with educational institutions and industry leaders.",
    //   avatar: "/api/placeholder/120/120",
    //   achievements: [
    //     "Oxford Graduate",
    //     "Partnership Expert",
    //     "Global Connector",
    //   ],
    //   linkedin: "#",
    //   email: "meera@saandrone.com",
    // },
  ];

  const stats = [
    { number: "50+", label: "Expert Trainers", icon: Users },
    { number: "25+", label: "Partner Institutions", icon: Award },
    { number: "15+", label: "Countries", icon: Globe },
    { number: "100+", label: "Courses", icon: BookOpen },
  ];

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
                  About <span className="gradient-text">Saandrone</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  We're revolutionizing education by creating a seamless bridge
                  between academic excellence and entrepreneurial innovation,
                  preparing the next generation of leaders and innovators.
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
                      <div className="text-2xl font-bold gradient-text">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="glass-card p-6 rounded-3xl">
                  <img
                    src={teamImage}
                    alt="Saandrone Team"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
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
                Our Purpose & Direction
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {visionMission.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className="glass-card border-glass-border hover-lift h-full">
                    <CardContent className="p-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-primary mb-6">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold mb-4">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Team */}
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
                Meet Our <span className="gradient-text">Leadership Team</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Visionary leaders with diverse expertise in education,
                technology, and entrepreneurship.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreTeam.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="glass-card border-glass-border hover-lift group h-full">
                    <CardContent className="p-6 text-center">
                      <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-accent/20 group-hover:border-accent transition-colors duration-300">
                        <AvatarImage
                          src={member.avatar}
                          alt={member.name}
                          className="object-cover object-top"
                        />
                        <AvatarFallback className="bg-gradient-primary text-white text-lg">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <h3 className="text-xl font-semibold mb-1">
                        {member.name}
                      </h3>
                      <p className="text-accent font-medium mb-3">
                        {member.role}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {member.bio}
                      </p>

                      {/* Achievements */}
                      <div className="flex flex-wrap gap-1 justify-center mb-4">
                        {member.achievements.map((achievement) => (
                          <Badge
                            key={achievement}
                            variant="secondary"
                            className="text-xs glass-card"
                          >
                            {achievement}
                          </Badge>
                        ))}
                      </div>

                      {/* Contact Links */}
                      <div className="flex justify-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-8 h-8 p-0 hover:bg-accent/10"
                        >
                          <Linkedin className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-8 h-8 p-0 hover:bg-accent/10"
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Staircase Grid 8x9 Section */}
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
                Saandrone <span className="gradient-text">Roadmap</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                Your step-by-step journey to personal growth, leadership, and
                industry-ready transformation.
              </p>
            </motion.div>

            <div className="space-y-4">
              {[
                // Row 1 → 2 items
                [
                  {
                    title: "Foundation",
                    desc: "8th",
                  },
                  {
                    title: "Teamwork",
                    desc: "Capstone Project, Employability / Entrepreneurship, Capstone execution (project/industry), Advanced interview & negotiation skills Major project, presentations, industry mentor review",
                  },
                ],
                // Row 2 → 3 items
                [
                  {
                    title: "Innovation",
                    desc: "7th",
                  },
                  {
                    title: "Learning",
                    desc: "Startup simulation, Business ideation workshops, Entrepreneurial & Innovation Mindset",
                  },
                  {
                    title: "Creativity",
                    desc: "Entrepreneurship Mindset, Hackathon Contests, mentor sessions",
                  },
                ],
                // Row 3 → 4 items
                [
                  {
                    title: "Collaboration",
                    desc: "6th",
                  },
                  {
                    title: "Integrity",
                    desc: "Industry Networking, Soft Skills",
                  },
                  {
                    title: "Leadership",
                    desc: "LinkedIn Optimization, Mock interviews, CV clinics, networking webinars",
                  },
                  {
                    title: "Excellence",
                    desc: "Entrepreneurship Mindset, Hackathon Contests, mentor sessions",
                  },
                ],
                // Row 4 → 5 items
                [
                  { title: "Impact", desc: "5th" },
                  {
                    title: "Growth",
                    desc: "Domain Specialization, Advanced Tech - Specialization workshops in chosen stream",
                  },
                  {
                    title: "Resilience",
                    desc: "LinkedIn Optimization, Coding Basics, Programming Basics",
                  },
                  {
                    title: "Vision",
                    desc: "Pitch preparation, Pitch contest, startup bootcamp, mentor sessions",
                  },
                  {
                    title: "Adaptability",
                    desc: "Hackathon Contests, , Startup & Innovation Mindset-3",
                  },
                ],
                // Row 5 → 6 items
                [
                  { title: "Empowerment", desc: "4th" },
                  {
                    title: "Trust",
                    desc: "Problem-Solving, Coding Clinic, Programming clinic, Logic development, Structured problem-solving",
                  },
                  {
                    title: "Curiosity",
                    desc: "Internships/Virtual labs, Online internship, mini-projects, certifications",
                  },
                  {
                    title: "Innovation+",
                    desc: "LinkedIn Optimization, Coding Basics, Programming Basics",
                  },
                  {
                    title: "Responsibility",
                    desc: "Pitch preparation, Pitch contest, startup bootcamp, mentor sessions",
                  },
                  {
                    title: "Sustainability",
                    desc: "Hackathon Contests, Startup & Innovation Mindset-2",
                  },
                ],
                // Row 6 → 7 items
                [
                  {
                    title: "Global Reach",
                    desc: "3rd",
                  },
                  {
                    title: "Diversity",
                    desc: "Communication, Digital Literacy-3",
                  },
                  {
                    title: "Creativity+",
                    desc: "Teamwork-Working in teams, Adaptability-Leadership basics, Team projects, roleplay, case studies",
                  },
                  {
                    title: "Excellence+",
                    desc: "Ethics-workplace ethics and conflict resolution",
                  },
                  {
                    title: "Community",
                    desc: "LinkedIn Optimization, Coding Basics, Programming Basics",
                  },
                  {
                    title: "Innovation Hub",
                    desc: "Pitch preparation, Pitch contest, startup bootcamp, mentor sessions",
                  },
                  {
                    title: "Progress",
                    desc: "Hackathon Contests, Startup & Innovation Mindset-1",
                  },
                ],
                // Row 7 → 8 items
                [
                  { title: "Opportunity", desc: "2nd" },
                  {
                    title: "Partnerships",
                    desc: "Communication, Digital Literacy-2",
                  },
                  {
                    title: "Dedication",
                    desc: "Professional email etiquette, Presentation & Report writing, Collaborative tool usage",
                  },
                  {
                    title: "Clarity",
                    desc: "Email & report drills, group presentations",
                  },
                  {
                    title: "Mentorship",
                    desc: "Re-emphasize - Mastery of Basics - Time Management, Mindfulness, Habit formation",
                  },
                  {
                    title: "Innovation Path",
                    desc: "LinkedIn Optimization, Coding Basics, Programming Basics",
                  },
                  {
                    title: "Strength",
                    desc: "Pitch preparation, Pitch contest, startup bootcamp, mentor sessions",
                  },
                  {
                    title: "Wisdom",
                    desc: "Interview readiness, Communication clinics",
                  },
                ],
                // Row 8 → 9 items
                [
                  { title: "Future", desc: "1st" },
                  {
                    title: "Collaboration+",
                    desc: "Communication, Digital Literacy-1",
                  },
                  {
                    title: "Integrity+",
                    desc: "Passion, Niche identification & career roadmap",
                  },
                  {
                    title: "Leadership+",
                    desc: "Mastery of Basics - Time Management, Mindfulness, Habit formation",
                  },
                  { title: "Excellence Pro", desc: "Growth Mindset" },
                  {
                    title: "Resilience+",
                    desc: "Goal Setting & Future planning",
                  },
                  {
                    title: "Innovation Pro",
                    desc: "Decoding IT opportunities",
                  },
                  {
                    title: "Sustainability+",
                    desc: "LinkedIn/profile creation",
                  },
                  {
                    title: "Legacy",
                    desc: "Interview readiness, Communication clinics",
                  },
                ],
              ].map((rowValues, rowIndex) => (
                <div
                  key={rowIndex}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-9 gap-4"
                >
                  {Array.from({ length: 9 }).map((_, colIndex) => {
                    const item = rowValues[colIndex];
                    const isFirstCol = colIndex === 0 && item;
                    return (
                      <motion.div
                        key={colIndex}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: rowIndex * colIndex * 0.04,
                        }}
                        className={`rounded-xl flex flex-col justify-center items-center text-center h-full min-h-[90px] md:min-h-[120px] ${
                          item
                            ? isFirstCol
                              ? "glass-card border-glass-border bg-gradient-to-r from-accent/40 to-accent/20 p-6 md:p-8"
                              : "glass-card border-glass-border bg-gradient-to-r from-accent/20 to-accent/10 p-4 md:p-6"
                            : "opacity-20"
                        }`}
                      >
                        {item && (
                          <>
                            {isFirstCol ? (
                              // First column: big text (title emphasized)
                              <h3 className="font-bold text-lg md:text-xl lg:text-2xl gradient-text">
                                {item.desc}
                              </h3>
                            ) : (
                              // Other columns: small description
                              <p className="text-xs md:text-sm text-muted-foreground text-start leading-snug">
                                {item.desc}
                              </p>
                            )}
                          </>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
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
                  Join the Saandrone Revolution
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Be part of the educational transformation that's shaping the
                  future of learning and entrepreneurship.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-primary hover:glow transition-all duration-300"
                  >
                    Get Started Today
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="glass-card border-accent/30 hover:border-accent hover:bg-accent/10"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
