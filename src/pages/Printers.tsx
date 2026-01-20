import { useState } from "react";
import { motion } from "framer-motion";
import {
  Printer,
  ScanLine,
  Network,
  FileText,
  Maximize,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import EnquiryModal from "@/components/EnquiryModal";

interface PrinterModel {
  id: string;
  name: string;
  category: string;
  features: string[];
  icon: typeof Printer;
}

const canonPrinters: PrinterModel[] = [
  { id: "canon-4225", name: "Canon Advance 4225", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4235", name: "Canon Advance 4235", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4245", name: "Canon Advance 4245", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4251", name: "Canon Advance 4251", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4525", name: "Canon Advance 4525", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4535", name: "Canon Advance 4535", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4545", name: "Canon Advance 4545", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4551", name: "Canon Advance 4551", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4725", name: "Canon Advance 4725", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4735", name: "Canon Advance 4735", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
  { id: "canon-4745", name: "Canon Advance 4745", category: "canon", features: ["A4 / A3 / Legal", "Scanner", "Xerox", "Network Printing"], icon: Printer },
];

const hpPrinters: PrinterModel[] = [
  { id: "hp-4125", name: "HP LaserJet 4125", category: "hp", features: ["A4 Printing", "Scanner", "Xerox", "Network Ready"], icon: Printer },
  { id: "hp-126", name: "HP LaserJet 126", category: "hp", features: ["A4 Printing", "Scanner", "Xerox", "Compact Design"], icon: Printer },
  { id: "hp-1105", name: "HP LaserJet 1105", category: "hp", features: ["A4 Printing", "Scanner", "Xerox", "Energy Efficient"], icon: Printer },
];

const largeFormatPrinters: PrinterModel[] = [
  { id: "lf-a0", name: "A0 Plotting Solutions", category: "large-format", features: ["A0 Size Plotting", "CAD Drawings", "Engineering Blueprints", "High Resolution"], icon: Maximize },
  { id: "lf-a1", name: "A1 Plotting Solutions", category: "large-format", features: ["A1 Size Plotting", "Architectural Plans", "CAD Drawings", "Precision Output"], icon: Maximize },
  { id: "lf-a2", name: "A2 Plotting Solutions", category: "large-format", features: ["A2 Size Plotting", "Technical Drawings", "Posters", "Presentations"], icon: Maximize },
  { id: "lf-poster", name: "Poster & Banner Printing", category: "large-format", features: ["High-Resolution Posters", "Banners", "Marketing Materials", "Vibrant Colors"], icon: Maximize },
];

const categories = [
  { id: "all", name: "All Printers" },
  { id: "canon", name: "Canon Advance" },
  { id: "hp", name: "HP Printers" },
  { id: "large-format", name: "Large Format" },
];

const Printers = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPrinter, setSelectedPrinter] = useState("");

  const allPrinters = [...canonPrinters, ...hpPrinters, ...largeFormatPrinters];

  const filteredPrinters =
    activeCategory === "all"
      ? allPrinters
      : allPrinters.filter((printer) => printer.category === activeCategory);

  const handleEnquiry = (printerName: string) => {
    setSelectedPrinter(printerName);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-gradient-to-br from-primary via-secondary to-primary relative overflow-hidden">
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
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Our <span className="text-accent">Printers</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
              Explore our extensive range of Canon & HP printers available for rental. 
              All machines are well-maintained and ready for your business needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-card border-b border-border sticky top-[72px] z-40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Printers Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Canon Section */}
          {(activeCategory === "all" || activeCategory === "canon") && (
            <div className="mb-16">
              <AnimatedSection className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Printer className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                    Canon Advance – Black & White Machines
                  </h2>
                </div>
                <p className="text-muted-foreground ml-13 pl-[52px]">
                  High-performance multifunction devices for enterprise-level printing
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {canonPrinters.map((printer, index) => (
                  <AnimatedSection key={printer.id} delay={index * 0.05}>
                    <div className="h-full p-6 bg-card rounded-2xl border border-border shadow-card card-hover group">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-300">
                        <Printer className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors duration-300" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-4">
                        {printer.name}
                      </h3>
                      <ul className="space-y-2 mb-6">
                        {printer.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-muted-foreground text-sm">
                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="accent"
                        className="w-full"
                        onClick={() => handleEnquiry(printer.name)}
                      >
                        Enquiry Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          {/* HP Section */}
          {(activeCategory === "all" || activeCategory === "hp") && (
            <div className="mb-16">
              <AnimatedSection className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Printer className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                    HP Black & White Printers
                  </h2>
                </div>
                <p className="text-muted-foreground ml-13 pl-[52px]">
                  Reliable HP printers for everyday business printing needs
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hpPrinters.map((printer, index) => (
                  <AnimatedSection key={printer.id} delay={index * 0.05}>
                    <div className="h-full p-6 bg-card rounded-2xl border border-border shadow-card card-hover group">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-300">
                        <Printer className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors duration-300" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-4">
                        {printer.name}
                      </h3>
                      <ul className="space-y-2 mb-6">
                        {printer.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-muted-foreground text-sm">
                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="accent"
                        className="w-full"
                        onClick={() => handleEnquiry(printer.name)}
                      >
                        Enquiry Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          {/* Large Format Section */}
          {(activeCategory === "all" || activeCategory === "large-format") && (
            <div>
              <AnimatedSection className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Maximize className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                    Large Format Printing Solutions
                  </h2>
                </div>
                <p className="text-muted-foreground ml-13 pl-[52px]">
                  Professional plotting and printing for architects, engineers, and designers
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 gap-6">
                {largeFormatPrinters.map((printer, index) => (
                  <AnimatedSection key={printer.id} delay={index * 0.05}>
                    <div className="h-full p-6 bg-card rounded-2xl border border-border shadow-card card-hover group">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent transition-colors duration-300">
                        <Maximize className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors duration-300" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-4">
                        {printer.name}
                      </h3>
                      <ul className="space-y-2 mb-6">
                        {printer.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-muted-foreground text-sm">
                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="accent"
                        className="w-full"
                        onClick={() => handleEnquiry(printer.name)}
                      >
                        Enquiry Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We have more models and solutions available. Contact us to discuss your specific requirements.
            </p>
            <Button
              variant="accent"
              size="xl"
              onClick={() => handleEnquiry("")}
            >
              Send General Enquiry
              <ArrowRight className="w-5 h-5" />
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPrinter={selectedPrinter}
      />
    </Layout>
  );
};

export default Printers;
