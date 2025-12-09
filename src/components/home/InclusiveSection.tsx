import { Hand, Volume2, Focus, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const InclusiveSection = () => {
  const features = [
    {
      icon: Hand,
      title: "Tunarungu",
      description: "Pembelajaran dengan bahasa isyarat dan visual interaktif",
      color: "primary",
    },
    {
      icon: Focus,
      title: "ADHD",
      description: "Mode fokus dengan konten terstruktur dan gamifikasi",
      color: "accent",
    },
    {
      icon: Volume2,
      title: "Tunanetra",
      description: "Dukungan audio narasi dan screen reader optimized",
      color: "secondary",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              Pendidikan untuk Semua
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Pendidikan Inklusif</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Platform kami dirancang untuk memastikan setiap orang dapat belajar
            dengan cara yang paling sesuai untuk mereka.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="glass-effect border-border/50 group hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-2">
                <div className="mx-auto p-4 rounded-2xl bg-primary/10 group-hover:glow-primary transition-all mb-4 w-fit">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InclusiveSection;
