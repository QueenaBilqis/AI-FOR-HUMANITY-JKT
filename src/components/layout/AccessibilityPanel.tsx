import { useState, useEffect } from "react";
import { Hand, Volume2, Focus, ChevronLeft, ChevronRight, Send, Loader2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";

interface AccessibilityPanelProps {
  onModeChange?: (mode: string | null) => void;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const AccessibilityPanel = ({ onModeChange }: AccessibilityPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { speak, stop, isSpeaking } = useTextToSpeech();

  // Auto-read messages for tunanetra mode
  useEffect(() => {
    if (activeMode === "tunanetra" && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === "assistant") {
        speak(lastMessage.content);
      }
    }
  }, [messages, activeMode, speak]);

  const handleModeSelect = (mode: string) => {
    const newMode = activeMode === mode ? null : mode;
    setActiveMode(newMode);
    onModeChange?.(newMode);
    setMessages([]);
    stop(); // Stop any ongoing speech
    
    if (newMode) {
      const welcomeMessages: Record<string, string> = {
        tunarungu: "Selamat datang di Mode Tunarungu! 👋\n\nSaya bisa membantu kamu:\n• Mencari bahasa isyarat untuk kata tertentu\n• Menjelaskan gerakan tangan dengan detail\n\nCoba ketik kata yang ingin kamu pelajari bahasa isyaratnya!",
        tunanetra: "Selamat datang di Mode Tunanetra! Saya akan membacakan semua konten untuk kamu. Saya akan membantu dengan narasi audio yang jelas dan penjelasan deskriptif tanpa visual. Tanyakan apa saja dan saya akan menjelaskan dengan detail!",
        adhd: "Hai! Selamat datang di Mode ADHD! 🚀\n\nDi sini kamu akan dapat:\n• Pembelajaran singkat & interaktif\n• Mini quiz yang seru\n• Tips fokus yang praktis\n\nMau belajar apa hari ini? Ketik topiknya!"
      };
      const welcomeMsg = welcomeMessages[newMode];
      setMessages([{ role: "assistant", content: welcomeMsg }]);
      
      // Auto-speak welcome message for tunanetra
      if (newMode === "tunanetra") {
        setTimeout(() => speak(welcomeMsg), 500);
      }
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !activeMode || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const action = activeMode === "tunarungu" 
        ? "sign_language_dictionary" 
        : activeMode === "tunanetra" 
        ? "audio_narration" 
        : "micro_learning";

      const { data, error } = await supabase.functions.invoke("accessibility-ai", {
        body: { mode: activeMode, message: userMessage, action }
      });

      if (error) throw error;

      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
    } catch (error: any) {
      console.error("Error:", error);
      toast.error(error.message || "Gagal mengirim pesan");
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Maaf, terjadi kesalahan. Silakan coba lagi." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const modes = [
    {
      id: "tunarungu",
      label: "Tunarungu",
      description: "Kamus Bahasa Isyarat",
      icon: Hand,
    },
    {
      id: "tunanetra",
      label: "Tunanetra",
      description: "Mode Audio Deskriptif",
      icon: Volume2,
    },
    {
      id: "adhd",
      label: "ADHD",
      description: "Pembelajaran Interaktif",
      icon: Focus,
    },
  ];

  return (
    <div
      className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%-3rem)]"
      }`}
    >
      <div className="flex items-stretch">
        <div className="glass-effect rounded-r-xl p-4 w-[320px] max-h-[80vh] flex flex-col">
          <h3 className="font-heading text-sm font-semibold text-primary mb-4 text-glow">
            Aksesibilitas
          </h3>
          
          <div className="space-y-2 mb-4">
            {modes.map((mode) => (
              <Tooltip key={mode.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant={activeMode === mode.id ? "default" : "outline"}
                    className={`w-full justify-start gap-3 transition-all ${
                      activeMode === mode.id
                        ? "glow-primary"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => handleModeSelect(mode.id)}
                  >
                    <mode.icon className="h-4 w-4" />
                    <span className="text-sm">{mode.label}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{mode.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          {activeMode && (
            <>
              {/* TTS Controls for Tunanetra */}
              {activeMode === "tunanetra" && (
                <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-accent/10">
                  <Volume2 className="h-4 w-4 text-accent" />
                  <span className="text-xs text-muted-foreground flex-1">Text-to-Speech Aktif</span>
                  {isSpeaking && (
                    <Button size="sm" variant="ghost" onClick={stop} className="h-6 px-2">
                      <VolumeX className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              )}

              <ScrollArea className="flex-1 pr-2 mb-3 min-h-[200px] max-h-[300px]">
                <div className="space-y-3">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg text-sm whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-primary/20 ml-4"
                          : "bg-muted/50 mr-4"
                      }`}
                    >
                      {msg.content}
                      {activeMode === "tunanetra" && msg.role === "assistant" && (
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => speak(msg.content)}
                          className="mt-2 h-6 text-xs"
                        >
                          <Volume2 className="h-3 w-3 mr-1" /> Baca Ulang
                        </Button>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-center gap-2 text-muted-foreground p-3">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Memproses...</span>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    activeMode === "tunarungu" 
                      ? "Cari bahasa isyarat..." 
                      : activeMode === "tunanetra"
                      ? "Tanyakan sesuatu..."
                      : "Mau belajar apa?"
                  }
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1 bg-background/50"
                />
                <Button 
                  size="icon" 
                  onClick={sendMessage}
                  disabled={isLoading || !input.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="glass-effect rounded-r-lg px-2 py-8 hover:bg-primary/20 transition-colors"
        >
          {isOpen ? (
            <ChevronLeft className="h-5 w-5 text-primary" />
          ) : (
            <ChevronRight className="h-5 w-5 text-primary" />
          )}
        </button>
      </div>
    </div>
  );
};

export default AccessibilityPanel;
