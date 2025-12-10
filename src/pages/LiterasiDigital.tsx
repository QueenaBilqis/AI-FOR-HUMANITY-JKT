import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { 
  Heart, 
  Brain, 
  Users, 
  Smartphone,
  Gamepad2,
  Palette,
  Sparkles,
  Play,
  Music,
  Timer,
  MessageCircle,
  Bot,
  Puzzle,
  Mic,
  Moon,
  Wind
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect, useRef } from "react";

const PelatihanEmosi = () => {
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale" | "idle">("idle");
  const [breathTimer, setBreathTimer] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [calmScore, setCalmScore] = useState(0);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  const emotions = [
    { id: "happy", emoji: "😊", name: "Senang", color: "bg-yellow-500/20 border-yellow-500/50" },
    { id: "sad", emoji: "😢", name: "Sedih", color: "bg-blue-500/20 border-blue-500/50" },
    { id: "angry", emoji: "😠", name: "Marah", color: "bg-red-500/20 border-red-500/50" },
    { id: "scared", emoji: "😨", name: "Takut", color: "bg-purple-500/20 border-purple-500/50" },
    { id: "surprised", emoji: "😲", name: "Terkejut", color: "bg-orange-500/20 border-orange-500/50" },
  ];

  const empathyScenarios = [
    {
      situation: "Temanmu terjatuh di taman bermain dan menangis",
      options: [
        { text: "Menertawakan dia", correct: false },
        { text: "Membantu dia berdiri dan bertanya apakah dia baik-baik saja", correct: true },
        { text: "Mengabaikan dan pergi bermain", correct: false },
      ]
    },
    {
      situation: "Ada anak baru di kelas yang duduk sendirian",
      options: [
        { text: "Mengajaknya bermain bersama", correct: true },
        { text: "Membiarkannya sendiri", correct: false },
        { text: "Berbisik-bisik tentang dia", correct: false },
      ]
    },
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBreathing) {
      interval = setInterval(() => {
        setBreathTimer(prev => {
          if (breathPhase === "inhale" && prev >= 4) {
            setBreathPhase("hold");
            return 0;
          } else if (breathPhase === "hold" && prev >= 7) {
            setBreathPhase("exhale");
            return 0;
          } else if (breathPhase === "exhale" && prev >= 8) {
            setCalmScore(s => Math.min(s + 10, 100));
            setBreathPhase("inhale");
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathing, breathPhase]);

  const startBreathing = () => {
    setIsBreathing(true);
    setBreathPhase("inhale");
    setBreathTimer(0);
  };

  const stopBreathing = () => {
    setIsBreathing(false);
    setBreathPhase("idle");
    setBreathTimer(0);
  };

  const getBreathInstruction = () => {
    switch (breathPhase) {
      case "inhale": return `Tarik napas... (${4 - breathTimer})`;
      case "hold": return `Tahan... (${7 - breathTimer})`;
      case "exhale": return `Hembuskan... (${8 - breathTimer})`;
      default: return "Tekan mulai untuk berlatih";
    }
  };

  return (
    <>
      <Helmet>
        <title>Pelatihan Emosi - AI for Humanity</title>
        <meta
          name="description"
          content="Pelatihan emosi interaktif untuk anak-anak. Belajar mengenal, mengatur emosi, dan berempati dengan cara yang menyenangkan."
        />
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="pt-24 pb-12 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full mb-6">
                <Heart className="h-4 w-4 text-pink-400" />
                <span className="text-sm text-muted-foreground">
                  Pelatihan Emosi
                </span>
              </div>
              
              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Mengenal &</span>
                <br />
                <span className="text-foreground">Mengelola Emosi</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Belajar memahami perasaanmu dan orang lain dengan cara yang seru dan interaktif!
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Tabs */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="emotions" className="max-w-5xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 glass-effect">
                <TabsTrigger value="emotions" className="data-[state=active]:bg-primary/20">
                  <Heart className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Mengenal Emosi</span>
                  <span className="sm:hidden">Emosi</span>
                </TabsTrigger>
                <TabsTrigger value="regulate" className="data-[state=active]:bg-primary/20">
                  <Wind className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Mengatur Emosi</span>
                  <span className="sm:hidden">Atur</span>
                </TabsTrigger>
                <TabsTrigger value="empathy" className="data-[state=active]:bg-primary/20">
                  <Users className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Empati & Sosial</span>
                  <span className="sm:hidden">Empati</span>
                </TabsTrigger>
                <TabsTrigger value="activities" className="data-[state=active]:bg-primary/20">
                  <Gamepad2 className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Aktivitas</span>
                  <span className="sm:hidden">Main</span>
                </TabsTrigger>
              </TabsList>

              {/* Mengenal Emosi */}
              <TabsContent value="emotions">
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h2 className="font-heading text-2xl font-bold mb-2">Pilih Emosimu Hari Ini</h2>
                    <p className="text-muted-foreground">Klik emoji yang menggambarkan perasaanmu</p>
                  </div>

                  <div className="grid grid-cols-5 gap-4 max-w-2xl mx-auto">
                    {emotions.map((emotion) => (
                      <button
                        key={emotion.id}
                        onClick={() => setSelectedEmotion(emotion.id)}
                        className={`p-4 rounded-2xl border-2 transition-all hover:scale-110 ${
                          selectedEmotion === emotion.id 
                            ? `${emotion.color} glow-primary` 
                            : "glass-effect border-border/50"
                        }`}
                      >
                        <span className="text-4xl block">{emotion.emoji}</span>
                        <span className="text-xs mt-2 block text-muted-foreground">{emotion.name}</span>
                      </button>
                    ))}
                  </div>

                  {selectedEmotion && (
                    <Card className="glass-effect max-w-2xl mx-auto">
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <span className="text-6xl mb-4 block">
                            {emotions.find(e => e.id === selectedEmotion)?.emoji}
                          </span>
                          <h3 className="font-heading text-xl font-bold mb-2">
                            Kamu merasa {emotions.find(e => e.id === selectedEmotion)?.name}
                          </h3>
                          <p className="text-muted-foreground">
                            {selectedEmotion === "happy" && "Bagus! Senang adalah perasaan yang indah. Berbagi kebahagiaanmu dengan orang lain!"}
                            {selectedEmotion === "sad" && "Tidak apa-apa merasa sedih. Coba tarik napas dalam-dalam atau ceritakan ke orang yang kamu percaya."}
                            {selectedEmotion === "angry" && "Marah itu wajar. Coba hitung 1-10 perlahan atau pergi ke tempat tenang sebentar."}
                            {selectedEmotion === "scared" && "Takut itu normal. Ingat, ada orang dewasa yang bisa membantumu."}
                            {selectedEmotion === "surprised" && "Wah, ada sesuatu yang tidak terduga! Apakah itu kejutan yang baik atau buruk?"}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Flashcards */}
                  <div className="grid md:grid-cols-3 gap-4 mt-8">
                    {[
                      { emoji: "😊", title: "Senang", desc: "Saat kita tertawa, bermain, atau mendapat sesuatu yang kita suka" },
                      { emoji: "😢", title: "Sedih", desc: "Saat kita kehilangan sesuatu atau merasa kecewa" },
                      { emoji: "😠", title: "Marah", desc: "Saat sesuatu terasa tidak adil atau mengganggu kita" },
                    ].map((card, i) => (
                      <Card key={i} className="glass-effect group hover:border-primary/50 transition-all cursor-pointer">
                        <CardContent className="pt-6 text-center">
                          <span className="text-5xl group-hover:scale-125 transition-transform block mb-3">{card.emoji}</span>
                          <h4 className="font-heading font-bold mb-1">{card.title}</h4>
                          <p className="text-sm text-muted-foreground">{card.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Mengatur Emosi */}
              <TabsContent value="regulate">
                <div className="space-y-8">
                  {/* Breathing Exercise */}
                  <Card className="glass-effect max-w-2xl mx-auto border-primary/30">
                    <CardHeader className="text-center">
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Wind className="h-5 w-5 text-primary" />
                        Latihan Pernapasan 4-7-8
                      </CardTitle>
                      <CardDescription>Teknik untuk menenangkan diri</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className={`w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center transition-all duration-1000 ${
                        breathPhase === "inhale" ? "scale-125 bg-primary/30" :
                        breathPhase === "hold" ? "scale-125 bg-accent/30" :
                        breathPhase === "exhale" ? "scale-100 bg-muted/30" :
                        "scale-100 bg-muted/20"
                      }`}>
                        <span className="text-lg font-semibold">
                          {breathPhase !== "idle" ? breathTimer : "🧘"}
                        </span>
                      </div>
                      
                      <p className="text-xl font-heading mb-4">{getBreathInstruction()}</p>
                      
                      {calmScore > 0 && (
                        <div className="mb-4">
                          <p className="text-sm text-muted-foreground mb-1">Tingkat Ketenangan</p>
                          <div className="w-full bg-muted rounded-full h-3">
                            <div 
                              className="bg-primary h-3 rounded-full transition-all" 
                              style={{ width: `${calmScore}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <Button
                        onClick={isBreathing ? stopBreathing : startBreathing}
                        className={isBreathing ? "bg-destructive hover:bg-destructive/90" : "gradient-metaverse"}
                      >
                        {isBreathing ? "Berhenti" : "Mulai Latihan"}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Quick Calm Game */}
                  <Card className="glass-effect max-w-2xl mx-auto">
                    <CardHeader className="text-center">
                      <CardTitle className="flex items-center justify-center gap-2">
                        <Timer className="h-5 w-5 text-accent" />
                        Game "Tenang dalam 5 Detik"
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-muted/30 text-center">
                          <span className="text-3xl mb-2 block">🌊</span>
                          <p className="text-sm">Bayangkan ombak laut yang tenang</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center">
                          <span className="text-3xl mb-2 block">🌸</span>
                          <p className="text-sm">Tarik napas seperti mencium bunga</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center">
                          <span className="text-3xl mb-2 block">🎈</span>
                          <p className="text-sm">Hembuskan seperti meniup balon</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center">
                          <span className="text-3xl mb-2 block">⭐</span>
                          <p className="text-sm">Sebutkan 3 hal yang kamu syukuri</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Story about managing anger */}
                  <Card className="glass-effect max-w-2xl mx-auto">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="h-5 w-5 text-pink-400" />
                        Cerita: Dino yang Belajar Sabar
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 rounded-xl bg-muted/20 space-y-3">
                        <p className="text-muted-foreground">
                          🦖 Dino sangat marah karena es krimnya jatuh. Wajahnya merah dan dia ingin menangis keras.
                        </p>
                        <p className="text-muted-foreground">
                          🧘 Lalu Dino ingat kata ibunya: "Tarik napas dalam-dalam, hitung sampai 5..."
                        </p>
                        <p className="text-muted-foreground">
                          ⭐ Setelah menenangkan diri, Dino bilang: "Ibu, es krimku jatuh. Boleh beli lagi?"
                        </p>
                        <p className="text-primary font-semibold">
                          💡 Dino belajar bahwa bicara dengan tenang lebih baik daripada marah!
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Empati & Sosial */}
              <TabsContent value="empathy">
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h2 className="font-heading text-2xl font-bold mb-2">Bagaimana Kamu Akan Membantu?</h2>
                    <p className="text-muted-foreground">Pilih jawaban yang paling baik</p>
                  </div>

                  {empathyScenarios.map((scenario, idx) => (
                    <Card key={idx} className="glass-effect max-w-2xl mx-auto">
                      <CardHeader>
                        <CardTitle className="text-lg">Situasi {idx + 1}</CardTitle>
                        <CardDescription className="text-base">{scenario.situation}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {scenario.options.map((option, optIdx) => (
                            <button
                              key={optIdx}
                              className={`w-full p-3 rounded-lg text-left transition-all border ${
                                option.correct 
                                  ? "hover:bg-green-500/20 hover:border-green-500/50" 
                                  : "hover:bg-red-500/20 hover:border-red-500/50"
                              } border-border/50`}
                            >
                              {option.text}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Tech & Emotions */}
                  <Card className="glass-effect max-w-2xl mx-auto border-accent/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-accent" />
                        Teknologi & Emosi
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 rounded-xl bg-muted/30">
                        <h4 className="font-semibold mb-2">🤖 Bagaimana Robot Memahami Emosi?</h4>
                        <p className="text-sm text-muted-foreground">
                          Robot menggunakan kamera untuk melihat ekspresi wajah dan mikrofon untuk mendengar nada suara. 
                          Tapi robot tidak benar-benar "merasakan" seperti manusia!
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-muted/30">
                        <h4 className="font-semibold mb-2">🔒 Menjaga Privasi</h4>
                        <p className="text-sm text-muted-foreground">
                          AI bukan manusia. Jangan ceritakan rahasia pribadi atau informasi penting ke robot atau aplikasi AI.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-muted/30">
                        <h4 className="font-semibold mb-2">📱 Menggunakan Teknologi dengan Aman</h4>
                        <p className="text-sm text-muted-foreground">
                          Batasi waktu layar, istirahat setiap 30 menit, dan selalu bicara dengan orang dewasa jika ada yang membuatmu tidak nyaman.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Aktivitas & Game */}
              <TabsContent value="activities">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Creativity */}
                  <Card className="glass-effect group hover:border-primary/50 transition-all">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Palette className="h-5 w-5 text-pink-400" />
                        Kreativitas
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Sparkles className="h-4 w-4" /> Buat Avatar Diri
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Bot className="h-4 w-4" /> Desain Robot Sendiri
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Mic className="h-4 w-4" /> Rekam Suara Cerita
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Puzzle className="h-4 w-4" /> Puzzle Robotik
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Games */}
                  <Card className="glass-effect group hover:border-accent/50 transition-all">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gamepad2 className="h-5 w-5 text-accent" />
                        Game Interaktif
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Brain className="h-4 w-4" /> Tebak Emosi AI
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Puzzle className="h-4 w-4" /> Labirin Emosi
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <MessageCircle className="h-4 w-4" /> Story Builder
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <Bot className="h-4 w-4" /> Buddy Robot Challenge
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Mindfulness */}
                  <Card className="glass-effect group hover:border-cyan-500/50 transition-all md:col-span-2">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Moon className="h-5 w-5 text-cyan-400" />
                        Mindfulness & Relaksasi
                      </CardTitle>
                      <CardDescription>Untuk ketenangan dan fokus</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-4 gap-4">
                        <div className="p-4 rounded-xl bg-muted/30 text-center hover:bg-primary/10 transition-colors cursor-pointer">
                          <Music className="h-8 w-8 mx-auto mb-2 text-primary" />
                          <p className="text-sm font-medium">Musik Relaksasi</p>
                          <p className="text-xs text-muted-foreground">Ramah autisme</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center hover:bg-primary/10 transition-colors cursor-pointer">
                          <Wind className="h-8 w-8 mx-auto mb-2 text-accent" />
                          <p className="text-sm font-medium">Napas 4-7-8</p>
                          <p className="text-xs text-muted-foreground">Teknik menenangkan</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center hover:bg-primary/10 transition-colors cursor-pointer">
                          <Timer className="h-8 w-8 mx-auto mb-2 text-pink-400" />
                          <p className="text-sm font-medium">Time-Out Positif</p>
                          <p className="text-xs text-muted-foreground">Ruang virtual tenang</p>
                        </div>
                        <div className="p-4 rounded-xl bg-muted/30 text-center hover:bg-primary/10 transition-colors cursor-pointer">
                          <Moon className="h-8 w-8 mx-auto mb-2 text-cyan-400" />
                          <p className="text-sm font-medium">Cerita Tidur</p>
                          <p className="text-xs text-muted-foreground">Cerita pendek menenangkan</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default PelatihanEmosi;
