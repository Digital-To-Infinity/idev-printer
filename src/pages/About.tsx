import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";

const milestones = [
  { year: "2014", title: "Founded", description: "Started with a vision to provide reliable printing solutions" },
  { year: "2016", title: "100 Clients", description: "Reached our first major milestone of serving 100 businesses" },
  { year: "2019", title: "Large Format", description: "Expanded into large format printing for architects" },
  { year: "2022", title: "500+ Clients", description: "Serving over 500 satisfied corporate clients" },
  { year: "2024", title: "10+ Years", description: "A decade of excellence in printer rental services" },
];

const values = [
  {
    icon: Shield,
    title: "Reliability",
    description: "Consistent, dependable service you can count on every time.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership",
    description: "We build long-term relationships, not just transactions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Staying updated with the latest printing technology.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your success is our priority in everything we do.",
  },
];

const expertise = [
  "Canon Advance Series Specialists",
  "HP Enterprise Solutions Certified",
  "Large Format Plotting Experts",
  "Network Printing Architecture",
  "Corporate Bulk Solutions",
  "24/7 Technical Support",
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-secondary to-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full mb-6"
            >
              <Award className="w-4 h-4 text-accent" />
              <span className="text-accent font-semibold text-sm">
                Since 2014
              </span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              About <span className="text-accent">PrintPro</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
              For over a decade, we've been the trusted partner for businesses seeking 
              reliable, professional printer rental and printing solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                A Decade of Trusted Service
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  PrintPro was founded with a simple mission: to provide businesses with 
                  reliable, cost-effective printing solutions that they can depend on. 
                  Over the past 10+ years, we've grown from a small local operation to 
                  a trusted partner serving over 500 businesses.
                </p>
                <p>
                  Our journey began when we noticed that many businesses struggled with 
                  managing their printing infrastructure. The high costs of purchasing 
                  equipment, maintenance headaches, and technology upgrades were 
                  creating significant challenges for companies of all sizes.
                </p>
                <p>
                  Today, we specialize in Canon and HP enterprise machines, offering 
                  flexible rental solutions that grow with your business. Our commitment 
                  to quality, reliability, and customer service remains at the core of 
                  everything we do.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                {/* Timeline */}
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex gap-6 items-start"
                    >
                      <div className="w-20 flex-shrink-0">
                        <div className="font-display text-2xl font-bold text-accent">
                          {milestone.year}
                        </div>
                      </div>
                      <div className="flex-1 pb-6 border-l-2 border-border pl-6 relative">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent rounded-full" />
                        <h4 className="font-display font-bold text-foreground mb-1">
                          {milestone.title}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <AnimatedSection delay={0}>
              <div className="h-full p-8 lg:p-10 bg-card rounded-2xl border border-border shadow-card">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  To deliver reliable, cost-effective, and high-quality printing solutions 
                  that empower businesses to focus on what they do best. We strive to be 
                  the most trusted printing partner through exceptional service, 
                  well-maintained equipment, and responsive technical support.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="h-full p-8 lg:p-10 bg-primary rounded-2xl shadow-card">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-primary-foreground/80 text-lg leading-relaxed">
                  To become the most trusted long-term printing partner for businesses 
                  across industries. We envision a future where every business, regardless 
                  of size, has access to premium printing technology without the burden 
                  of ownership and maintenance.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Experience & Expertise Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-3xl" />
                <div className="relative bg-card p-8 lg:p-10 rounded-2xl border border-border shadow-xl">
                  <div className="text-center mb-8">
                    <Award className="w-16 h-16 text-accent mx-auto mb-4" />
                    <div className="font-display text-5xl font-bold text-foreground mb-2">
                      10+ Years
                    </div>
                    <div className="text-xl text-muted-foreground">
                      of Industry Experience
                    </div>
                  </div>

                  <div className="space-y-3">
                    {expertise.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="font-medium text-foreground">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Expertise
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                Deep Technical Knowledge
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our team brings deep expertise in Canon and HP enterprise machines. 
                We understand the nuances of different printer models, their ideal 
                use cases, and how to optimize them for your specific needs.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-5 bg-muted rounded-xl"
                  >
                    <value.icon className="w-8 h-8 text-accent mb-3" />
                    <h4 className="font-display font-bold text-foreground mb-1">
                      {value.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join over 500 businesses who trust PrintPro for their printing needs. 
              Let's discuss how we can help optimize your printing infrastructure.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default About;
