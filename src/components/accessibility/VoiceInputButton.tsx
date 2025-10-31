import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  className?: string;
}

export const VoiceInputButton = ({ onTranscript, className }: VoiceInputButtonProps) => {
  const { isListening, startListening, stopListening } = useAccessibility();

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening((transcript) => {
        onTranscript(transcript);
      });
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleClick}
      className={`${className} ${isListening ? 'animate-pulse border-primary bg-primary/10' : ''}`}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
      title={isListening ? "Listening... Click to stop" : "Click to speak your skills"}
    >
      {isListening ? (
        <MicOff className="h-5 w-5 text-primary" />
      ) : (
        <Mic className="h-5 w-5" />
      )}
    </Button>
  );
};
