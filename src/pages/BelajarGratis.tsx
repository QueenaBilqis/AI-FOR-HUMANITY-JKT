import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { 
  BookOpen, 
  Clock, 
  Laptop, 
  ExternalLink, 
  ChevronDown, 
  Target,
  Lightbulb,
  Gamepad2,
  Trophy,
  Star
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const BelajarGratis = () => {
  const weeklyContent = [
    {
      week: 1,
      title: "Halo, Dunia Coding!",
      objectives: [
        "Coding itu seperti memberi resep ke robot",
        "Komputer butuh perintah jelas dan berurutan",
        "Kenalan dengan Scratch — dunia ajaib tempat karakter bisa bergerak!"
      ],
      steps: [
        "Buka browser (Chrome, Firefox, dll)",
        "Ketik: scratch.mit.edu → tekan Enter",
        "Klik tombol hijau \"Create\"",
        "Lihat kotak warna-warni = blok perintah"
      ],
      code: `when [green flag] clicked
move 10 steps
say [Halo, aku si Kucing Coder!] for 2 seconds`,
      challenge: "Buat kucingmu berjalan ke kanan, lalu bilang: \"Aku siap belajar coding!\""
    },
    {
      week: 2,
      title: "Ulangi, Tapi Pintar!",
      objectives: [
        "Daripada menulis perintah 10x, pakai \"ulangi\"!",
        "Ini disebut loop — senjata rahasia programmer!"
      ],
      steps: [
        "Buat kucing berputar jadi lingkaran",
        "Ubah angka 36 jadi 10 → lihat bentuknya!",
        "Ubah move 10 jadi move 20 → lebih cepat?"
      ],
      code: `when [green flag] clicked
repeat (36)
  move 10 steps
  turn right 10 degrees
end`,
      challenge: "Buat karaktermu berputar 360 derajat, lalu bilang: \"Wussh! Aku bisa loop!\""
    },
    {
      week: 3,
      title: "Ayo Main Bareng!",
      objectives: [
        "Karakter bisa bereaksi saat diklik!",
        "Ini namanya event — seperti tombol ajaib!"
      ],
      steps: [
        "Klik karakter kucing",
        "Pilih kategori Events (biru muda)",
        "Seret blok when this sprite clicked"
      ],
      code: `when this sprite clicked
change color effect by 25
play sound [meow v]`,
      challenge: "Tambahkan dua karakter. Saat kucing diklik, anjing mendekat dan bilang: \"Ayo main bareng!\""
    },
    {
      week: 4,
      title: "Proyek Akhir – Game Tangkap Ikan!",
      objectives: [
        "Buat game di mana kucing harus menangkap ikan",
        "Ikan bergerak acak di layar",
        "Ada skor yang bertambah!"
      ],
      steps: [
        "Ganti latar belakang → pilih laut/sungai",
        "Tambahkan ikan dari library",
        "Buat ikan bergerak acak",
        "Tambahkan variabel Skor"
      ],
      code: `// Untuk ikan:
when [green flag] clicked
forever
  go to random position
  wait 1 seconds
end

when this sprite clicked
change [Skor v] by 1`,
      challenge: "Klik bendera hijau → klik ikan secepatnya! Kamu resmi jadi Junior Coder!"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Belajar Coding Gratis - AI for Humanity</title>
        <meta
          name="description"
          content="Belajar coding gratis untuk anak usia 8-12 tahun dengan Scratch. Mari berpikir seperti programmer dalam 4 minggu!"
        />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="pt-24 pb-12 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-6 gradient-metaverse text-foreground px-4 py-1">
                <BookOpen className="h-3 w-3 mr-2" />
                Level 0 - Pemula
              </Badge>
              
              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Buku Saku Siswa:</span>
                <br />
                Mari Berpikir Seperti Programmer!
              </h1>

              <p className="text-xl text-muted-foreground mb-8 italic">
                "Di sini, kamu nggak perlu jadi jenius. Cukup bawa rasa ingin tahu, 
                berani coba, dan senyum saat salah!"
              </p>

              {/* Info Cards */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="glass-effect px-4 py-2 rounded-lg flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent" />
                  <span className="text-sm">Usia: 8-12 tahun</span>
                </div>
                <div className="glass-effect px-4 py-2 rounded-lg flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm">Durasi: 4 Minggu</span>
                </div>
                <div className="glass-effect px-4 py-2 rounded-lg flex items-center gap-2">
                  <Laptop className="h-4 w-4 text-accent" />
                  <span className="text-sm">HP/Laptop + Internet</span>
                </div>
              </div>

              <a
                href="https://scratch.mit.edu"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="gradient-metaverse text-foreground glow-primary hover:scale-105 transition-transform"
                >
                  Buka Scratch
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Weekly Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Accordion type="single" collapsible className="max-w-4xl mx-auto space-y-4">
              {weeklyContent.map((week) => (
                <AccordionItem
                  key={week.week}
                  value={`week-${week.week}`}
                  className="glass-effect border border-border/50 rounded-xl overflow-hidden"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-primary/5">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/20 glow-primary">
                        <span className="font-heading font-bold text-primary">
                          {week.week}
                        </span>
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-muted-foreground mb-1">
                          Minggu {week.week}
                        </p>
                        <h3 className="font-heading font-semibold text-lg">
                          {week.title}
                        </h3>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 pt-4">
                      {/* Objectives */}
                      <Card className="bg-muted/30 border-border/30">
                        <CardHeader className="pb-2">
                          <CardTitle className="flex items-center gap-2 text-base">
                            <Target className="h-4 w-4 text-primary" />
                            Apa yang Akan Kamu Pelajari?
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {week.objectives.map((obj, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <Lightbulb className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                                {obj}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>

                      {/* Steps */}
                      <Card className="bg-muted/30 border-border/30">
                        <CardHeader className="pb-2">
                          <CardTitle className="flex items-center gap-2 text-base">
                            <Gamepad2 className="h-4 w-4 text-accent" />
                            Langkah-Langkah
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ol className="space-y-2">
                            {week.steps.map((step, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary">
                                  {i + 1}
                                </span>
                                {step}
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>

                      {/* Code */}
                      <div className="rounded-xl overflow-hidden border border-border/50">
                        <div className="bg-muted/50 px-4 py-2 border-b border-border/50 flex items-center gap-2">
                          <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-destructive/50" />
                            <div className="w-3 h-3 rounded-full bg-accent/50" />
                            <div className="w-3 h-3 rounded-full bg-primary/50" />
                          </div>
                          <span className="text-xs text-muted-foreground ml-2">Scratch Blocks</span>
                        </div>
                        <pre className="p-4 bg-background/50 overflow-x-auto">
                          <code className="text-sm font-mono text-primary">
                            {week.code}
                          </code>
                        </pre>
                      </div>

                      {/* Challenge */}
                      <Card className="border-accent/50 bg-accent/5">
                        <CardHeader className="pb-2">
                          <CardTitle className="flex items-center gap-2 text-base text-accent">
                            <Trophy className="h-4 w-4" />
                            Tantangan Minggu Ini
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {week.challenge}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Closing */}
            <div className="max-w-2xl mx-auto text-center mt-16">
              <Card className="glass-effect border-primary/30 glow-primary">
                <CardContent className="pt-8 pb-8">
                  <h3 className="font-heading text-2xl font-bold gradient-text mb-4">
                    Penutup
                  </h3>
                  <p className="text-muted-foreground mb-4 italic">
                    "Kamu bukan cuma main game — kamu belajar menciptakan dunia!
                    Setiap klik, setiap blok, setiap kesalahan…
                    adalah langkah kecil menuju masa depan yang luar biasa."
                  </p>
                  <p className="font-semibold text-primary text-glow">
                    Teruslah penasaran. Teruslah mencoba. Dunia butuh idemu!
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default BelajarGratis;
