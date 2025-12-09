import { useState } from "react";
import { Bot, ChevronLeft, ChevronRight, Send, X, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! Saya AI Asisten untuk AI for Humanity. 🤖✨\n\nSaya bisa membantu kamu:\n• Belajar coding dengan Scratch\n• Memahami konsep programming\n• Menjawab pertanyaan tentang teknologi\n\nApa yang ingin kamu pelajari hari ini?",
      isBot: true,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    const newMessage: Message = {
      id: messages.length + 1,
      text: userMessage,
      isBot: false,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("accessibility-ai", {
        body: { mode: "general", message: userMessage }
      });

      if (error) throw error;

      const botResponse: Message = {
        id: messages.length + 2,
        text: data.response,
        isBot: true,
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error: unknown) {
      console.error("Error:", error);
      const errorMessage = error instanceof Error ? error.message : "Gagal mengirim pesan";
      toast.error(errorMessage);
      const botResponse: Message = {
        id: messages.length + 2,
        text: "Maaf, terjadi kesalahan. Silakan coba lagi.",
        isBot: true,
      };
      setMessages((prev) => [...prev, botResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "Apa itu coding?",
    "Cara mulai Scratch",
    "Tips fokus belajar"
  ];

  return (
    <div
      className={`fixed right-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
        isOpen ? "translate-x-0" : "translate-x-[calc(100%-3rem)]"
      }`}
    >
      <div className="flex items-stretch">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="glass-effect rounded-l-lg px-2 py-8 hover:bg-accent/20 transition-colors"
        >
          {isOpen ? (
            <ChevronRight className="h-5 w-5 text-accent" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-accent" />
          )}
        </button>
        <div className="glass-effect rounded-l-xl w-[350px] h-[500px] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-accent/20 glow-accent">
                <Bot className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-accent text-glow-accent">
                  AI Asisten
                </h3>
                <p className="text-xs text-muted-foreground">Powered by Gemini AI</p>
              </div>
              <Sparkles className="h-4 w-4 text-accent/60 animate-pulse" />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap ${
                      message.isBot
                        ? "bg-muted text-foreground rounded-bl-none"
                        : "bg-primary text-primary-foreground rounded-br-none glow-primary"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-2xl rounded-bl-none px-4 py-2 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Berpikir...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground mb-2">Pertanyaan cepat:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((q, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => setInputValue(q)}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t border-border/50">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ketik pertanyaanmu..."
                className="bg-muted/50 border-border/50 focus:border-accent"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="bg-accent hover:bg-accent/80 glow-accent"
                disabled={isLoading || !inputValue.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
