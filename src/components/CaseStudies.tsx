import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ChevronRight, X } from "lucide-react";

const CaseStudies = () => {
const caseStudies = [
  {
    id: 1,
    title: "Cisco Systems",
    shortDesc:
      "Verification of router ASICs enabling reliable high-speed data processing in global telecom networks.",
    category: "Cisco",
    client: "Cisco Systems",
    problem:
      "Cisco required robust verification for ASIC router chips that handled global packet memory and complex command interpretation.",
    approach:
      "Developed a SystemVerilog UVM testbench from scratch, implemented advanced agents, scoreboards, and a reference model, and performed coverage closure.",
    tools: "SystemVerilog, UVM, VCS, Verdi, AXI protocols.",
    outcome:
      "Reduced silicon bring-up time and ensured error-free packet routing in mission-critical telecom infrastructure.",
    impact:
      "Enabled Cisco to deliver reliable high-speed routers supporting global telecom networks."
  },
  {
    id: 2,
    title: "Intel",
    shortDesc:
      "SoC-level verification of NVMe controller IP and CPU subsystems for networking applications.",
    category: "Intel",
    client: "Intel",
    problem:
      "Intel needed end-to-end verification for high-performance SoCs integrating NVMe and CPU subsystems.",
    approach:
      "Created subsystem-level UVM testbenches, managed regression automation, and closed functional/code coverage at 100%.",
    tools: "SystemVerilog, UVM, VCS, Jenkins, AXI, PCIe.",
    outcome:
      "Enabled on-time delivery of reliable SoCs powering telecom data centers.",
    impact:
      "Ensured high-performance and validated SoCs for networking and storage applications."
  },
  {
    id: 3,
    title: "Qualcomm",
    shortDesc:
      "Verification of Snapdragon CPU subsystems for telecom-grade performance.",
    category: "Qualcomm",
    client: "Qualcomm",
    problem:
      "Qualcomm’s Snapdragon SoC required deep verification of execution units and cache memory hierarchies for telecom devices.",
    approach:
      "Designed verification environments using SystemVerilog UVM, implemented coverage analysis, and developed test vectors for ARMv7 processors.",
    tools: "SystemVerilog, UVM, ARM CPUs, Verdi, QuestaSim.",
    outcome:
      "Improved processor efficiency and reduced verification cycle time for mobile and telecom applications.",
    impact:
      "Enhanced Snapdragon SoCs with reliable and optimized CPU subsystems."
  },
  {
    id: 4,
    title: "Amazon (via TeamUP Tech)",
    shortDesc:
      "Verification support for modem PHY and channel quality metrics in cloud networking projects.",
    category: "Amazon",
    client: "Amazon (via TeamUP Tech)",
    problem:
      "Amazon needed verification of modem PHY blocks in a telecom networking project with high channel quality requirements.",
    approach:
      "Built UVM agents/scoreboards, integrated MATLAB test vectors, and verified PHY-level metrics.",
    tools: "SystemVerilog, UVM, MATLAB, VCS.",
    outcome:
      "Delivered stable and validated PHY layers enabling cloud-based telecom services.",
    impact:
      "Enabled Amazon to deliver robust cloud networking solutions with telecom-grade PHY performance."
  }
];




  return (
    <section id="case-studies" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">
            Case Studies
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Real Results
            </span>
            <span className="text-foreground"> from Real Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from those who've experienced the difference. Our customers share success stories, 
            showcasing the impact of our solutions. From small businesses to leaders, see how we've helped 
            people achieve results. Let their experiences inspire you!
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {caseStudies.map((study, index) => (
            <Card 
              key={study.id} 
              className="bg-gradient-card border-card-border backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in flex flex-col w-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit mb-2 text-xs">
                  {study.category}
                </Badge>
                <CardTitle className="text-lg font-bold text-foreground line-clamp-3 mb-2">
                  {study.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm line-clamp-5 flex-1">
                  {study.shortDesc}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-4 mt-auto">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline-hero" size="sm" className="group w-50 text-sm h-10 mt-8">
                      Read Full Case Study
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-background border border-border">
                    <DialogHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {study.category}
                          </Badge>
                          <DialogTitle className="text-2xl font-bold text-foreground pr-8">
                            {study.title}
                          </DialogTitle>
                        </div>
                      </div>
                    </DialogHeader>
                    
                    <div className="space-y-6 mt-6">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Client/Context</h4>
                        <p className="text-muted-foreground">{study.client}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Problem</h4>
                        <p className="text-muted-foreground">{study.problem}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Approach</h4>
                        <p className="text-muted-foreground">{study.approach}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Tools/Tech</h4>
                        <p className="text-muted-foreground">{study.tools}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Outcome</h4>
                        <p className="text-muted-foreground">{study.outcome}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Impact</h4>
                        <p className="text-muted-foreground">{study.impact}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;