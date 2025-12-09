import { useState } from "react";
import { Hand, Volume2, Focus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface AccessibilityPanelProps {
  onModeChange?: (mode: string | null) => void;
}

const AccessibilityPanel = ({ onModeChange }: AccessibilityPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<string | null>(null);

  const handleModeSelect = (mode: string) => {
    const newMode = activeMode === mode ? null : mode;
    setActiveMode(newMode);
    onModeChange?.(newMode);
  };

  const modes = [
    {
      id: "tunarungu",
      label: "Tunarungu",
      description: "Mode Bahasa Isyarat",
      icon: Hand,
    },
    {
      id: "tunanetra",
      label: "Tunanetra",
      description: "Mode Audio",
      icon: Volume2,
    },
    {
      id: "adhd",
      label: "ADHD",
      description: "Mode Fokus",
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
        <div className="glass-effect rounded-r-xl p-4 min-w-[200px]">
          <h3 className="font-heading text-sm font-semibold text-primary mb-4 text-glow">
            Aksesibilitas
          </h3>
          <div className="space-y-3">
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
