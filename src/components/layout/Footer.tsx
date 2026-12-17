import { Link } from "react-router-dom";
import {
  Rocket,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Programs", href: "/programs" },
        { name: "Contact", href: "/contact" },
        { name: "Careers", href: "/careers" },
      ],
    },
    {
      title: "For Students",
      links: [
        { name: "Student Portal", href: "/student-portal" },
        { name: "Courses", href: "/courses" },
        { name: "Certifications", href: "/certifications" },
        { name: "Resources", href: "/resources" },
      ],
    },
    {
      title: "For Institutions",
      links: [
        { name: "College Portal", href: "/college-portal" },
        { name: "Partnership", href: "/partnership" },
        { name: "Analytics", href: "/analytics" },
        { name: "Support", href: "/support" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
  ];

  return (
    <footer className="bg-card/50 border-t border-border backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-x-2 group">
              <img
                src="/assets/saandrone-logo.png"
                alt="saandrone-logo"
                className="object-cover w-12 h-12 rounded-full"
                loading="lazy"
              />
              <span className="text-2xl font-heading font-bold gradient-text">
                Saandrone
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md mt-4">
              Bridging the gap between academic learning and entrepreneurial
              success. Empowering students, colleges, and trainers with
              innovative educational solutions.
            </p>

            {/* Newsletter signup */}
            {/* <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Stay Updated</h4>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter your email"
                  className="glass-card border-accent/30 flex-1"
                />
                <Button
                  size="sm"
                  className="bg-gradient-primary hover:glow transition-all duration-300"
                >
                  Subscribe
                </Button>
              </div>
            </div> */}
            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-muted-foreground hover:text-accent transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info and social links */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
            {/* Contact info */}
            <div className="space-y-2">
              <h4 className="font-semibold">Chennai</h4>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <p>
                  <MapPin className="h-4 w-4" />
                </p>
                <span className="text-sm">
                  204-Real Enclave, 41, Josier Street, Nungambakkam, Chennai -
                  600 034
                </span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+(91) 784 5050 100</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Salem</h4>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <p>
                  <MapPin className="h-4 w-4" />
                </p>
                <span className="text-sm">
                  Yaraa.Biz, No.51, Azad Nagar, Suramanagalam, Salem - 5.
                </span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+(91) 894 0000 101</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Dubai U.A.E</h4>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <p>
                  <MapPin className="h-4 w-4" />
                </p>
                <span className="text-sm">
                  Fortune9 Advisors LLC, <br /> Dubai U.A.E
                </span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+(971) 58 5911116</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Saudi Arabia</h4>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <p>
                  <MapPin className="h-4 w-4" />
                </p>
                <span className="text-sm">
                  High Access Logistics Dammam King <br /> Dammam 32241, Saudi
                  Arabia
                </span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+(966) 53 827 1879</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>
            &copy; 2025 Saandrone. All rights reserved. | Empowering Educational
            Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
