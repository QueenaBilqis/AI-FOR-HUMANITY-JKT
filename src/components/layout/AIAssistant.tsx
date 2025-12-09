import { useState } from "react";
import { Bot, ChevronLeft, ChevronRight, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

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
      text: "Halo! Saya AI Assistant. Ada yang bisa saya bantu tentang pembelajaran coding?",
      isBot: true,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false,
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: "Terima kasih atas pertanyaannya! Saya akan membantu kamu belajar coding. Coba mulai dengan Scratch di scratch.mit.edu ya!",
        isBot: true,
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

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
        <div className="glass-effect rounded-l-xl w-[320px] h-[450px] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-accent/20 glow-accent">
                <Bot className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-accent text-glow-accent">
                  AI Assistant
                </h3>
                <p className="text-xs text-muted-foreground">Online</p>
              </div>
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
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                      message.isBot
                        ? "bg-muted text-foreground rounded-bl-none"
                        : "bg-primary text-primary-foreground rounded-br-none glow-primary"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border/50">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ketik pesan..."
                className="bg-muted/50 border-border/50 focus:border-accent"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="bg-accent hover:bg-accent/80 glow-accent"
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
