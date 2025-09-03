import { Badge } from "@/components/ui/badge";

const AreasOfExpertise = () => {
const expertiseAreas = [
  {
    title: "Protocol Verification",
    description: "PCIe, SATA, AXI, DDR, Ethernet, USB."
  },
  {
    title: "Coverage-Driven Methodologies",
    description: "UVM, OVM, Specman/e with functional/code coverage."
  },
  {
    title: "High-Performance SoCs",
    description: "Networking ASICs, baseband SoCs, RFICs, and DSPs."
  },
  {
    title: "Formal & Simulation Tools",
    description: "VCS, QuestaSim, Verdi, Debussy, Specman."
  },
  {
    title: "Compliance & Standards",
    description: "Ensuring designs meet telecom-grade performance and reliability."
  },
  {
    title: "Subsystem Integration",
    description: "Verification of CPU, memory hierarchies, and cache coherency."
  }
];





  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
         
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Area of Expertise
            </span>
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {expertiseAreas.map((area, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-foreground mb-3">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasOfExpertise;