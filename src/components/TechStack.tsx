import { Badge } from "@/components/ui/badge";

const TechStack = () => {
const techCategories = [
  {
    title: "Languages & Methodologies",
    items: ["Verilog", "SystemVerilog", "UVM", "OVM", "Specman/e"]
  },
  {
    title: "Simulation & Debug Tools",
    items: ["Synopsys VCS", "QuestaSim", "Verdi", "Debussy", "DVE"]
  },
  {
    title: "Protocols",
    items: ["PCIe", "DDR", "AXI", "AMBA", "SATA", "Ethernet", "USB", "Bluetooth", "UCIe"]
  },
  {
    title: "Scripting & Automation",
    items: ["Perl", "Python", "Shell scripting", "Jenkins"]
  },
  {
    title: "Platforms & Standards",
    items: ["Linux", "Telecom compliance standards (DO-160, FCC)"]
  },
  {
    title: "Emulation & Prototyping",
    items: ["Palladium", "Veloce", "FPGA-based platforms for pre-silicon validation"]
  }
];




  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Technology Stack and
            </span>
            <span className="text-foreground"> Tools</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {techCategories.map((category, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, itemIndex) => (
                  <span 
                    key={itemIndex}
                    className="px-3 py-1 bg-secondary/50 text-secondary-foreground rounded-full text-sm border border-border/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;