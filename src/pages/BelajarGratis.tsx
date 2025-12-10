import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { 
  BookOpen, 
  Clock, 
  Laptop, 
  ExternalLink, 
  Target,
  Lightbulb,
  Gamepad2,
  Trophy,
  Star,
  Sparkles,
  Film,
  Brain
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BelajarGratis = () => {
  const levels = [
    {
      id: "level0",
      title: "Level 0",
      subtitle: "Mari Berpikir Seperti Programmer!",
      icon: Star,
      color: "text-primary",
      weeks: [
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
      ]
    },
    {
      id: "level2",
      title: "Level 2",
      subtitle: "Jadi Game Designer!",
      icon: Gamepad2,
      color: "text-accent",
      weeks: [
        {
          week: 1,
          title: "Gerakkan Sendiri!",
          objectives: [
            "Pakai tombol keyboard untuk menggerakkan karakter",
            "Belajar tentang koordinat X dan Y"
          ],
          steps: [
            "Pilih blok Events",
            "Cari when key pressed",
            "Tambahkan change x by untuk kanan-kiri"
          ],
          code: `when [right arrow] key pressed
change x by 10

when [left arrow] key pressed
change x by -10`,
          challenge: "Tambahkan atas & bawah → karakter bisa bebas bergerak!"
        },
        {
          week: 2,
          title: "Musuh Datang!",
          objectives: [
            "Bikin musuh berjalan otomatis",
            "Pakai if on edge, bounce"
          ],
          steps: [
            "Tambah sprite musuh",
            "Gunakan forever loop",
            "Tambahkan bounce di tepi"
          ],
          code: `when [green flag] clicked
forever
  move 5 steps
  if on edge, bounce
end`,
          challenge: "Tambahkan lebih dari 1 musuh dengan kecepatan beda-beda!"
        },
        {
          week: 3,
          title: "Nyawa & Game Over",
          objectives: [
            "Buat variabel baru: Nyawa",
            "Logika jika bersentuhan musuh → nyawa berkurang"
          ],
          steps: [
            "Buat variabel Nyawa",
            "Set nyawa awal = 3",
            "Cek touching musuh"
          ],
          code: `when [green flag] clicked
set [Nyawa v] to 3
forever
  if <touching [musuh v]?> then
    change [Nyawa v] by -1
    wait 1 seconds
  end
end`,
          challenge: "Jika nyawa 0 → tampilkan \"GAME OVER!\" & hentikan game"
        },
        {
          week: 4,
          title: "Proyek Akhir – Game Hindari Monster!",
          objectives: [
            "Karakter digerakkan keyboard",
            "Minimal 2 musuh",
            "Ada nyawa & Game Over"
          ],
          steps: [
            "Gabungkan semua yang dipelajari",
            "Buat karakter pemain",
            "Buat minimal 2 musuh",
            "Tambah sistem nyawa"
          ],
          code: `// Untuk pemain:
when [green flag] clicked
set [Nyawa v] to 3
forever
  if <touching [monster v]?> then
    change [Nyawa v] by -1
    if <[Nyawa] = 0> then
      say [GAME OVER!]
      stop [all v]
    end
  end
end`,
          challenge: "Lulus kalau temanmu bisa memainkan game tanpa kamu jelasin!"
        }
      ]
    },
    {
      id: "level3",
      title: "Level 3",
      subtitle: "Jadi Animator & Story Maker!",
      icon: Film,
      color: "text-pink-400",
      weeks: [
        {
          week: 1,
          title: "Ganti Kostum Biar Hidup!",
          objectives: [
            "Saat berjalan → kostum berubah seperti animasi",
            "Belajar tentang costume animation"
          ],
          steps: [
            "Klik tab Costumes",
            "Lihat kostum yang tersedia",
            "Gunakan next costume dalam loop"
          ],
          code: `when [green flag] clicked
forever
  next costume
  wait 0.2 seconds
end`,
          challenge: "Buat animasi khusus saat bergerak saja!"
        },
        {
          week: 2,
          title: "Cerita dengan Dialog!",
          objectives: [
            "Bikin percakapan antara 2 karakter",
            "Mengatur timing dialog"
          ],
          steps: [
            "Tambah 2 karakter",
            "Gunakan say dan wait",
            "Atur urutan percakapan"
          ],
          code: `say [Hai!] for 2 seconds
wait 2 seconds
say [Namaku Coder!] for 2 seconds`,
          challenge: "Buat dialog 4-5 kalimat antara 2 karakter!"
        },
        {
          week: 3,
          title: "Suara & Musik!",
          objectives: [
            "Tambahkan background music",
            "Efek suara untuk aksi"
          ],
          steps: [
            "Klik tab Sounds",
            "Pilih atau upload musik",
            "Gunakan play sound"
          ],
          code: `when [green flag] clicked
forever
  play sound [pop] until done
end`,
          challenge: "Tambahkan efek suara saat karakter melompat/bergerak!"
        },
        {
          week: 4,
          title: "Proyek Akhir – Film Mini Animasi",
          objectives: [
            "Cerita 30-60 detik",
            "Ada dialog dan musik",
            "Ada animasi gerak"
          ],
          steps: [
            "Pilih tema cerita",
            "Buat storyboard sederhana",
            "Gabungkan animasi, dialog, musik"
          ],
          code: `// Contoh opening:
when [green flag] clicked
switch backdrop to [space v]
wait 1 seconds
say [Di suatu galaksi jauh...] for 3 seconds
play sound [mysterious v]`,
          challenge: "Lulus kalau penonton bisa mengerti ceritamu!"
        }
      ]
    },
    {
      id: "level4",
      title: "Level 4",
      subtitle: "Programmer Cerdas dengan Logic Blocks!",
      icon: Brain,
      color: "text-cyan-400",
      weeks: [
        {
          week: 1,
          title: "If Else = Keputusan!",
          objectives: [
            "Belajar logika if-else",
            "Buat keputusan berdasarkan kondisi"
          ],
          steps: [
            "Pilih blok Control",
            "Cari if-else",
            "Tambahkan kondisi dari Sensing"
          ],
          code: `if <touching [edge v]?> then
  say [Awas! Jurang!] for 2 seconds
else
  move 10 steps
end`,
          challenge: "Jika menyentuh warna merah → bilang \"Bahaya!\""
        },
        {
          week: 2,
          title: "Sensor + Warna",
          objectives: [
            "Bikin level tidak boleh menyentuh lava merah!",
            "Deteksi warna tertentu"
          ],
          steps: [
            "Gambar area merah di backdrop",
            "Gunakan touching color",
            "Kurangi nyawa jika sentuh"
          ],
          code: `if <touching color [#FF0000]?> then
  change [Nyawa v] by -1
end`,
          challenge: "Buat labirin dengan dinding merah berbahaya!"
        },
        {
          week: 3,
          title: "Timer & Kejar Waktu!",
          objectives: [
            "Tambahkan waktu yang terus berkurang",
            "Game semakin menantang!"
          ],
          steps: [
            "Buat variabel Waktu",
            "Set nilai awal (misal 30)",
            "Kurangi 1 setiap detik"
          ],
          code: `set [Waktu v] to 30
forever
  change [Waktu v] by -1
  wait 1 seconds
  if <[Waktu] = 0> then
    say [Waktu Habis!]
    stop [all v]
  end
end`,
          challenge: "Jika waktu habis → Game Over!"
        },
        {
          week: 4,
          title: "Proyek Akhir – Game Maze Tantangan Waktu",
          objectives: [
            "Keluar dari labirin sebelum waktu habis!",
            "Kombinasi semua skill"
          ],
          steps: [
            "Gambar labirin di backdrop",
            "Karakter mulai dari Start",
            "Timer 60 detik",
            "Finish = menang!"
          ],
          code: `when [green flag] clicked
set [Waktu v] to 60
go to x: -200 y: -150
forever
  if <touching [finish v]?> then
    say [MENANG! 🎉] for 3 seconds
    stop [all v]
  end
end`,
          challenge: "Lulus kalau gurumu bisa memainkan sampai selesai!"
        }
      ]
    }
  ];

  const renderWeekContent = (week: any) => (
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
            {week.objectives.map((obj: string, i: number) => (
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
            {week.steps.map((step: string, i: number) => (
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
  );

  return (
    <>
      <Helmet>
        <title>Belajar Coding Gratis - AI for Humanity</title>
        <meta
          name="description"
          content="Belajar coding gratis untuk anak usia 8-12 tahun dengan Scratch. Dari Level 0 hingga Level 4!"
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
                Buku Saku Siswa
              </Badge>
              
              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Belajar Coding</span>
                <br />
                Dari Nol Sampai Jago!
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
                  <span className="text-sm">4 Level × 4 Minggu</span>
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

        {/* Levels Tabs */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="level0" className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-4 mb-8 glass-effect">
                {levels.map((level) => (
                  <TabsTrigger 
                    key={level.id} 
                    value={level.id}
                    className="data-[state=active]:bg-primary/20"
                  >
                    <level.icon className={`h-4 w-4 mr-2 ${level.color}`} />
                    <span className="hidden sm:inline">{level.title}</span>
                    <span className="sm:hidden">{level.title.replace('Level ', 'L')}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {levels.map((level) => (
                <TabsContent key={level.id} value={level.id}>
                  <div className="text-center mb-8">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold mb-2">
                      <span className={level.color}>{level.title}</span> – {level.subtitle}
                    </h2>
                  </div>

                  <Accordion type="single" collapsible className="space-y-4">
                    {level.weeks.map((week) => (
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
                          {renderWeekContent(week)}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </TabsContent>
              ))}
            </Tabs>

            {/* Skills Summary */}
            <div className="max-w-2xl mx-auto text-center mt-16">
              <Card className="glass-effect border-primary/30 glow-primary">
                <CardContent className="pt-8 pb-8">
                  <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="font-heading text-2xl font-bold gradient-text mb-4">
                    Setelah Level 4, Kamu Sudah Bisa:
                  </h3>
                  <ul className="text-left max-w-md mx-auto space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Trophy className="h-4 w-4 text-accent" /> Membuat game sendiri
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Trophy className="h-4 w-4 text-accent" /> Mengatur animasi & suara
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Trophy className="h-4 w-4 text-accent" /> Memakai logika seperti programmer
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Trophy className="h-4 w-4 text-accent" /> Menyelesaikan masalah dengan kreatif
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <Trophy className="h-4 w-4 text-accent" /> Jadi kebanggaan sekolah & keluarga!
                    </li>
                  </ul>
                  <p className="font-semibold text-primary text-glow">
                    Semua programmer besar memulai dari blok pertama.
                    Kamu pun bisa mengubah dunia melalui kode! 🎮🚀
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
