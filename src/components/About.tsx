import { Badge } from "@/components/ui/badge";

const About = () => {
  const trustedCompanies = [
    "Meta", "Cisco", "Intel", "Amazon", "Qualcomm"];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <br />
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                <span className="bg-gradient-text bg-clip-text text-transparent">
                 About TeamUP Tech
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
               TeamUP Tech provides expert ASIC/RTL verification services to telecom and networking leaders such as Cisco, Intel, Qualcomm, Amazon, and Meta. Our engineers specialize in functional, block-level, and system-level verification for networking SoCs, modems, base stations, and processors. With decades of combined experience, we’ve helped clients bring high-performance, standards-compliant solutions to market faster.
              </p>
            
            </div>
          </div>

          {/* Trusted by Industry Leaders */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Trusted by Industry Leaders
            </h3>
            <div className="space-y-4">
              {trustedCompanies.map((company, index) => (
                <div 
                  key={company}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 flex items-center justify-between hover:bg-card/70 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                >
                  <span className="text-foreground font-medium">
                    {company}
                  </span>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;