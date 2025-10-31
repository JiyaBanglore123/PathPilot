import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { TextToSpeechButton } from "@/components/accessibility/TextToSpeechButton";
import { HighContrastToggle } from "@/components/accessibility/HighContrastToggle";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center gradient-hero">
      {/* Accessibility Controls */}
      <div className="fixed top-4 right-4 z-50 flex gap-2" role="toolbar" aria-label="Accessibility controls">
        <TextToSpeechButton />
        <HighContrastToggle />
      </div>

      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">404</h1>
        <p className="mb-6 text-2xl text-foreground font-medium">Oops! Page not found</p>
        <p className="mb-8 text-muted-foreground">The page you're looking for doesn't exist.</p>
        <Button asChild>
          <a href="/" aria-label="Return to home page">
            Return to Home
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
