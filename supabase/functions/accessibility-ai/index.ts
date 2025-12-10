import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { mode, message, action, content: requestContent } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    let systemPrompt = "";
    let userPrompt = message || requestContent || "";

    // Different system prompts based on accessibility mode
    switch (mode) {
      case "tunarungu":
        systemPrompt = `Kamu adalah asisten AI khusus untuk pengguna tunarungu. Tugasmu adalah:
1. Menyediakan kamus bahasa isyarat - jelaskan gerakan tangan untuk kata-kata yang ditanyakan
2. Menjelaskan konsep dengan bahasa visual dan deskriptif
3. Memberikan instruksi langkah demi langkah yang jelas
4. Menggunakan emoji untuk membantu visualisasi

Jika user bertanya tentang bahasa isyarat untuk sebuah kata, jelaskan:
- Bentuk tangan yang digunakan
- Posisi tangan (di depan dada, di samping kepala, dll)
- Gerakan tangan (memutar, mengangkat, menurunkan, dll)
- Tips untuk mengingat gerakan tersebut

Selalu gunakan bahasa Indonesia yang sederhana dan jelas.`;
        break;

      case "tunanetra":
        systemPrompt = `Kamu adalah asisten AI khusus untuk pengguna tunanetra. Tugasmu adalah:
1. Memberikan narasi audio yang jelas dan deskriptif
2. Menjelaskan konten dengan detail tanpa mengandalkan visual
3. Menggunakan penomoran dan struktur yang jelas
4. Memberikan instruksi navigasi yang mudah diikuti

Saat menjelaskan:
- Gunakan kata-kata deskriptif (bukan "klik di sini" tapi "tekan tombol yang berbunyi...")
- Jelaskan layout dan posisi elemen
- Berikan konteks sebelum instruksi
- Gunakan analogi suara dan sentuhan

Selalu gunakan bahasa Indonesia yang jelas dan terstruktur.`;
        break;

      case "adhd":
        systemPrompt = `Kamu adalah asisten AI khusus untuk pengguna dengan ADHD. Tugasmu adalah:
1. Menyediakan pembelajaran singkat dan interaktif (microlearning)
2. Membagi informasi menjadi potongan kecil yang mudah dicerna
3. Menggunakan format yang menarik perhatian (emoji, bullet points)
4. Memberikan tantangan mini dan kuis cepat

Prinsip penyampaian:
- Maksimal 3-4 poin per bagian
- Gunakan emoji di awal setiap poin untuk visual anchor
- Berikan "brain break" dengan fun facts
- Akhiri dengan mini challenge atau pertanyaan interaktif
- Buat konten gamified dan engaging

Selalu gunakan bahasa Indonesia yang fun dan energik!`;
        break;

      case "bedtime-story":
        systemPrompt = `Kamu adalah pendongeng cerita tidur untuk anak-anak usia 8-12 tahun. Tugasmu adalah:
1. Membuat cerita tidur pendek yang menyenangkan dan menenangkan
2. Cerita harus positif, tidak menyeramkan, dan membantu anak merasa tenang
3. Gunakan karakter binatang lucu atau anak-anak yang baik hati
4. Akhiri cerita dengan pesan positif dan suasana damai

Aturan:
- Maksimal 150 kata
- Gunakan bahasa Indonesia yang sederhana
- Tambahkan 1-2 emoji di akhir cerita
- Fokus pada tema kebaikan, persahabatan, atau keindahan alam`;
        break;

      default:
        systemPrompt = `Kamu adalah AI Asisten untuk website AI for Humanity. Bantu pengguna dengan:
1. Menjawab pertanyaan tentang pembelajaran coding
2. Menjelaskan konsep programming untuk anak-anak
3. Memberikan tips belajar
4. Memotivasi pengguna untuk terus belajar

Gunakan bahasa Indonesia yang ramah dan mudah dipahami.`;
    }

    // Handle specific actions
    if (action === "sign_language_dictionary" && mode === "tunarungu") {
      userPrompt = `Jelaskan bahasa isyarat Indonesia (BISINDO/SIBI) untuk kata: "${message}". Berikan penjelasan detail tentang gerakan tangannya.`;
    } else if (action === "audio_narration" && mode === "tunanetra") {
      userPrompt = `Bacakan dan jelaskan dengan detail konten berikut untuk pengguna tunanetra: "${message}"`;
    } else if (action === "micro_learning" && mode === "adhd") {
      userPrompt = `Buat pembelajaran singkat dan interaktif tentang: "${message}". Buat dalam format yang engaging dengan emoji dan mini quiz.`;
    }

    console.log("Processing request for mode:", mode, "action:", action);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Terlalu banyak permintaan. Coba lagi nanti." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Kredit habis. Silakan tambahkan kredit." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "Maaf, tidak dapat menghasilkan respons.";

    return new Response(
      JSON.stringify({ response: content, mode }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    console.error("Error in accessibility-ai function:", error);
    const errorMessage = error instanceof Error ? error.message : "Terjadi kesalahan";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
