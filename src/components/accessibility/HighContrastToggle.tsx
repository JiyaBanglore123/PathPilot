import { Button } from "@/components/ui/button";
import { Contrast } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface HighContrastToggleProps {
  className?: string;
}

export const HighContrastToggle = ({ className }: HighContrastToggleProps) => {
  const { isHighContrast, toggleHighContrast } = useAccessibility();

  return (
    <Button
      variant={isHighContrast ? "default" : "outline"}
      size="icon"
      onClick={toggleHighContrast}
      className={className}
      aria-label={isHighContrast ? "Disable high contrast mode" : "Enable high contrast mode"}
      title={isHighContrast ? "Disable high contrast mode" : "Enable high contrast mode"}
    >
      <Contrast className="h-5 w-5" />
    </Button>
  );
};
