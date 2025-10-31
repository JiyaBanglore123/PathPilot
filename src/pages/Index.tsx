import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket, Sparkles, TrendingUp } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { TextToSpeechButton } from "@/components/accessibility/TextToSpeechButton";
import { VoiceInputButton } from "@/components/accessibility/VoiceInputButton";
import { HighContrastToggle } from "@/components/accessibility/HighContrastToggle";
interface Career {
  id: number;
  title: string;
  matchingSkills: string[];
  description: string;
  nextSkills: string[];
}
const Index = () => {
  const [skills, setSkills] = useState("");
  const [results, setResults] = useState<Career[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const findCareerPath = async () => {
    if (!skills.trim()) {
      toast({
        title: "Please enter your skills",
        description: "Add at least one skill to get career suggestions",
        variant: "destructive"
      });
      return;
    }
    setIsSearching(true);
    setHasSearched(false);
    try {
      const response = await fetch("/career_data.json");
      const data = await response.json();
      const userSkills = skills.toLowerCase().split(",").map(s => s.trim()).filter(s => s);
      const matchedCareers = data.careers.map((career: Career) => {
        const matches = career.matchingSkills.filter(skill => userSkills.some(userSkill => skill.toLowerCase().includes(userSkill) || userSkill.includes(skill.toLowerCase())));
        return {
          ...career,
          matchCount: matches.length
        };
      }).filter((career: Career & {
        matchCount: number;
      }) => career.matchCount > 0).sort((a: Career & {
        matchCount: number;
      }, b: Career & {
        matchCount: number;
      }) => b.matchCount - a.matchCount).slice(0, 3);
      setTimeout(() => {
        setResults(matchedCareers);
        setIsSearching(false);
        setHasSearched(true);
        if (matchedCareers.length === 0) {
          toast({
            title: "No exact matches found",
            description: "Try different skills or broader terms"
          });
        }
      }, 800);
    } catch (error) {
      console.error("Error loading career data:", error);
      setIsSearching(false);
      toast({
        title: "Error loading data",
        description: "Please try again later",
        variant: "destructive"
      });
    }
  };
  return <div className="min-h-screen gradient-hero">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
        {/* Accessibility Controls */}
        <div className="fixed top-4 right-4 z-50 flex gap-2" role="toolbar" aria-label="Accessibility controls">
          <TextToSpeechButton />
          <HighContrastToggle />
        </div>

        {/* Header */}
        <header className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            <Rocket className="inline-block w-10 h-10 md:w-12 md:h-12 mb-2" /> PathPilot
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Discover Your Perfect Career Path
          </p>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            Type your skills and get instant career suggestions
          </p>
        </header>

        {/* Input Section */}
        <Card className="p-6 md:p-8 mb-8 shadow-soft hover:shadow-hover transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <div className="space-y-4">
            <div>
              <label htmlFor="skills" className="block text-sm font-medium mb-2">
                Your Skills <span className="text-muted-foreground">(comma-separated)</span>
              </label>
              <div className="relative">
                <Textarea 
                  id="skills" 
                  placeholder="e.g., JavaScript, React, Python, Design, Data Analysis..." 
                  value={skills} 
                  onChange={e => setSkills(e.target.value)} 
                  className="min-h-[100px] resize-none text-base pr-14" 
                  onKeyDown={e => {
                    if (e.key === "Enter" && e.ctrlKey) {
                      findCareerPath();
                    }
                  }}
                  aria-label="Enter your skills"
                />
                <VoiceInputButton 
                  onTranscript={(transcript) => {
                    setSkills(prev => prev ? `${prev}, ${transcript}` : transcript);
                    toast({
                      title: "Voice input captured",
                      description: `Added: ${transcript}`,
                    });
                  }}
                  className="absolute top-2 right-2"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Press Ctrl+Enter to search, or use the microphone for voice input
              </p>
            </div>
            
            <Button 
              onClick={findCareerPath} 
              disabled={isSearching} 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-6 text-lg transition-all duration-300 hover:scale-[1.02]"
              aria-label={isSearching ? "Searching for career paths" : "Find career paths based on your skills"}
            >
              {isSearching ? <>
                  <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                  Searching...
                </> : <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Find My Path
                </>}
            </Button>
          </div>
        </Card>

        {/* Results Section */}
        {hasSearched && <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {results.length > 0 ? <>
                <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
                  Your Career Matches
                </h2>
                {results.map((career, index) => <Link 
                    key={career.id} 
                    to={`/career/${career.title.toLowerCase().replace(/\s+/g, '-')}`}
                    aria-label={`View details for ${career.title} career path`}
                  >
                    <Card className="p-6 shadow-soft hover:shadow-hover transition-all duration-300 hover:scale-[1.02] animate-in fade-in slide-in-from-bottom-4 cursor-pointer" style={{
              animationDelay: `${index * 100}ms`
            }}>
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-3 rounded-xl">
                          <TrendingUp className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                            {career.title}
                          </h3>
                          <p className="text-muted-foreground mb-4">{career.description}</p>
                          
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium mb-2">Recommended Next Skills:</p>
                              <div className="flex flex-wrap gap-2">
                                {career.nextSkills.map((skill, idx) => <Badge key={idx} variant="secondary" className="bg-gradient-to-r from-secondary/20 to-accent/20 hover:from-secondary/30 hover:to-accent/30 transition-colors">
                                    {skill}
                                  </Badge>)}
                              </div>
                          </div>
                        </div>
                          <p className="text-sm text-primary mt-4 font-medium">
                            Click to learn more →
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Link>)}
              </> : <Card className="p-12 text-center shadow-soft">
                <p className="text-lg text-muted-foreground">
                  No matches found. Try entering different or broader skills!
                </p>
              </Card>}
          </div>}

        {/* Footer */}
        
      </div>
    </div>;
};
export default Index;