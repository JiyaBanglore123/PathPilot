import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useEffect, useRef } from "react";

interface TextToSpeechButtonProps {
  className?: string;
}

export const TextToSpeechButton = ({ className }: TextToSpeechButtonProps) => {
  const { isSpeaking, startSpeaking, stopSpeaking } = useAccessibility();
  const hasSpokenRef = useRef(false);

  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      hasSpokenRef.current = false;
    } else {
      // Get all visible text on the page
      const textElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, span, a, label, button');
      const texts: string[] = [];
      
      textElements.forEach((element) => {
        const text = element.textContent?.trim();
        if (text && !text.match(/^(Skip to|Read page|Stop reading)$/)) {
          texts.push(text);
        }
      });
      
      const fullText = texts.join('. ');
      startSpeaking(fullText);
      hasSpokenRef.current = true;
    }
  };

  useEffect(() => {
    return () => {
      if (hasSpokenRef.current) {
        stopSpeaking();
      }
    };
  }, [stopSpeaking]);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleClick}
      className={className}
      aria-label={isSpeaking ? "Stop reading page" : "Read page aloud"}
      title={isSpeaking ? "Stop reading page" : "Read page aloud"}
    >
      {isSpeaking ? (
        <VolumeX className="h-5 w-5" />
      ) : (
        <Volume2 className="h-5 w-5" />
      )}
    </Button>
  );
};
