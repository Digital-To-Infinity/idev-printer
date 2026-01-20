import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Printer,
  FileText,
  ScanLine,
  Network,
  LayoutGrid,
  ArrowRight,
  CheckCircle,
  Building2,
  HardHat,
  Landmark,
  Copy,
  Clock,
  Wrench,
  Users,
  Award,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-printer.jpg";

const services = [
  {
    icon: Printer,
    title: "Printer on Rent",
    description: "Premium Canon & HP printers for short-term and long-term rental needs.",
  },
  {
    icon: FileText,
    title: "Black & White Printing",
    description: "High-volume B&W printing solutions for corporate documentation.",
  },
  {
    icon: ScanLine,
    title: "Scanner & Xerox Services",
    description: "Fast and reliable scanning and photocopying services.",
  },
  {
    icon: Network,
    title: "Network Printers",
    description: "Enterprise-grade network printing for seamless office operations.",
  },
  {
    icon: LayoutGrid,
    title: "Large Format Printing",
    description: "A0, A1, A2 plotting for architects, engineers, and designers.",
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "A decade of trusted expertise in printer rental and printing solutions.",
  },
  {
    icon: Wrench,
    title: "Well-Maintained Machines",
    description: "Regular servicing ensures optimal performance and reliability.",
  },
  {
    icon: Clock,
    title: "Fast Technical Support",
    description: "Quick response times to minimize your downtime.",
  },
  {
    icon: Users,
    title: "Bulk Rental Solutions",
    description: "Tailored packages for corporate and large-scale requirements.",
  },
];

const industries = [
  { icon: Building2, name: "Corporate Offices" },
  { icon: HardHat, name: "Architects" },
  { icon: Landmark, name: "Engineers" },
  { icon: Copy, name: "Print Centers" },
  { icon: Landmark, name: "Government Firms" },
];

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary via-secondary to-primary">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full mb-6"
              >
                <Award className="w-4 h-4 text-accent" />
                <span className="text-accent font-semibold text-sm">
                  10+ Years of Excellence
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
              >
                Trusted Printer Rental{" "}
                <span className="text-accent">Solutions</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Premium printer rental and printing solutions for corporates, offices, 
                architects & engineers. Experience reliability with our well-maintained 
                Canon & HP machines.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/contact">
                  <Button variant="hero" size="xl">
                    Send Enquiry
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/printers">
                  <Button variant="heroOutline" size="xl">
                    View Printers
                  </Button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-primary-foreground/20"
              >
                {[
                  { value: "10+", label: "Years Experience" },
                  { value: "500+", label: "Happy Clients" },
                  { value: "1000+", label: "Printers Deployed" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="font-display text-3xl font-bold text-accent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-primary-foreground/70">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/20 rounded-3xl blur-3xl" />
                <img
                  src={heroImage}
                  alt="Professional printer rental solutions"
                  className="relative rounded-2xl shadow-2xl w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive printing solutions tailored to meet your business needs
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <AnimatedSection
                key={service.title}
                delay={index * 0.1}
                className="group"
              >
                <div className="h-full p-8 bg-card rounded-2xl border border-border shadow-card card-hover">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                Experience You Can Trust
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                With over a decade of industry experience, we understand what businesses 
                need from their printing solutions. Our commitment to quality and service 
                has made us the preferred choice for hundreds of companies.
              </p>

              <div className="space-y-4">
                {whyChooseUs.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-3xl" />
                <div className="relative bg-card p-8 rounded-2xl border border-border shadow-xl">
                  <div className="text-center mb-8">
                    <div className="font-display text-6xl font-bold text-accent mb-2">
                      10+
                    </div>
                    <div className="text-xl font-semibold text-foreground">
                      Years of Industry Experience
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { value: "500+", label: "Satisfied Clients" },
                      { value: "24/7", label: "Support Available" },
                      { value: "99%", label: "Uptime Guaranteed" },
                      { value: "1000+", label: "Projects Completed" },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center p-4 bg-muted rounded-xl">
                        <div className="font-display text-2xl font-bold text-foreground">
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Our Clients
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3 mb-4">
              Industries We Serve
            </h2>
            <p className="text-primary-foreground/70 text-lg">
              Trusted by professionals across diverse industries
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {industries.map((industry, index) => (
              <AnimatedSection
                key={industry.name}
                delay={index * 0.1}
                className="group"
              >
                <div className="flex flex-col items-center p-6 lg:p-8 bg-primary-foreground/5 rounded-2xl border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors duration-300">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
                    <industry.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="font-display font-semibold text-primary-foreground text-center">
                    {industry.name}
                  </h3>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* CTA */}
          <AnimatedSection delay={0.5} className="text-center mt-16">
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
