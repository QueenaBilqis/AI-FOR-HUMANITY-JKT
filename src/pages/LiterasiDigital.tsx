import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { 
  Monitor, 
  Shield, 
  Globe, 
  Users, 
  BookOpen,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const LiterasiDigital = () => {
  const topics = [
    {
      icon: Globe,
      title: "Internet & Web",
      description: "Memahami cara kerja internet dan cara mengakses informasi dengan aman",
      items: ["Browser & Search Engine", "Website vs Aplikasi", "URL & Domain"]
    },
    {
      icon: Shield,
      title: "Keamanan Digital",
      description: "Melindungi diri dari ancaman di dunia digital",
      items: ["Password yang Kuat", "Mengenali Phishing", "Privasi Online"]
    },
    {
      icon: Users,
      title: "Etika Digital",
      description: "Berperilaku baik dan bertanggung jawab di dunia maya",
      items: ["Netiquette", "Anti-Bullying", "Hak Cipta Digital"]
    },
    {
      icon: Monitor,
      title: "Aplikasi Produktif",
      description: "Menggunakan teknologi untuk meningkatkan produktivitas",
      items: ["Dokumen Digital", "Presentasi", "Kolaborasi Online"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Literasi Digital - AI for Humanity</title>
        <meta
          name="description"
          content="Pelajari literasi digital untuk menggunakan teknologi dengan aman dan bertanggung jawab. Program edukasi untuk semua usia."
        />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="pt-24 pb-12 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full mb-6">
                <Monitor className="h-4 w-4 text-accent" />
                <span className="text-sm text-muted-foreground">
                  Literasi Digital
                </span>
              </div>
              
              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Menguasai</span>
                <br />
                <span className="text-foreground">Dunia Digital</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Pelajari keterampilan digital esensial untuk navigasi yang aman dan 
                produktif di era teknologi modern.
              </p>
            </div>
          </div>
        </section>

        {/* Topics Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {topics.map((topic, index) => (
                <Card
                  key={topic.title}
                  className="glass-effect border-border/50 group hover:border-primary/50 transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 group-hover:glow-primary transition-all">
                        <topic.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="font-heading text-xl mb-2">
                          {topic.title}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                          {topic.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {topic.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA Section */}
            <div className="max-w-2xl mx-auto text-center mt-16">
              <Card className="glass-effect border-accent/30">
                <CardContent className="pt-8 pb-8">
                  <BookOpen className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="font-heading text-2xl font-bold mb-4">
                    Siap Memulai Perjalanan Digital?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Mulai dengan belajar coding dasar untuk memahami 
                    bagaimana teknologi bekerja dari dalam.
                  </p>
                  <Link to="/belajar">
                    <Button
                      size="lg"
                      className="gradient-metaverse text-foreground glow-primary hover:scale-105 transition-transform"
                    >
                      Mulai Belajar Coding
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default LiterasiDigital;
