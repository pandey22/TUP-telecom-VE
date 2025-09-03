import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Target, Settings, Lock, TrendingUp } from "lucide-react";

const WhyChoose = () => {
const reasons = [
  {
    title: "Deep Domain Experience",
    description: "Experience across Cisco, Intel, Qualcomm, Amazon, and Meta."
  },
  {
    title: "ASIC Verification Expertise",
    description: "Proven expertise in ASIC verification, regression automation, and coverage closure."
  },
  {
    title: "Large Talent Pool",
    description: "Access to a large pool of telecom-focused verification engineers."
  },
  {
    title: "Flexible Engagement Models",
    description: "Choose between on-demand talent or full-service verification."
  }
];



  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Why Choose
            </span>
            <span className="text-foreground"> TeamUP Tech</span>
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in flex flex-col items-start"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;