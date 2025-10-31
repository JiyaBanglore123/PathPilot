import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookOpen, Target, TrendingUp, Lightbulb, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { TextToSpeechButton } from "@/components/accessibility/TextToSpeechButton";
import { HighContrastToggle } from "@/components/accessibility/HighContrastToggle";

interface Career {
  id: number;
  title: string;
  matchingSkills: string[];
  description: string;
  nextSkills: string[];
}

interface CareerDetailData extends Career {
  detailedDescription: string;
  learningPath: {
    phase: string;
    duration: string;
    topics: string[];
  }[];
  resources: {
    name: string;
    type: string;
    url: string;
  }[];
  careerGrowth: string[];
}

const CareerDetail = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState<CareerDetailData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCareerData = async () => {
      try {
        const response = await fetch("/career_data.json");
        const data = await response.json();
        
        const foundCareer = data.careers.find(
          (c: Career) => c.title.toLowerCase().replace(/\s+/g, '-') === title
        );

        if (foundCareer) {
          // Enhance career data with detailed information
          const enhancedCareer: CareerDetailData = {
            ...foundCareer,
            detailedDescription: getDetailedDescription(foundCareer.title),
            learningPath: getLearningPath(foundCareer.title),
            resources: getResources(foundCareer.title),
            careerGrowth: getCareerGrowth(foundCareer.title),
          };
          setCareer(enhancedCareer);
        } else {
          toast({
            title: "Career not found",
            description: "The requested career path could not be found",
            variant: "destructive",
          });
          navigate("/");
        }
      } catch (error) {
        console.error("Error loading career data:", error);
        toast({
          title: "Error loading data",
          description: "Please try again later",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadCareerData();
  }, [title, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse text-2xl text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!career) {
    return null;
  }

  return (
    <div className="min-h-screen gradient-hero">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        {/* Accessibility Controls */}
        <div className="fixed top-4 right-4 z-50 flex gap-2" role="toolbar" aria-label="Accessibility controls">
          <TextToSpeechButton />
          <HighContrastToggle />
        </div>

        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 hover:bg-primary/10 transition-colors"
          aria-label="Go back to career search"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Search
        </Button>

        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {career.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-6">
            {career.detailedDescription}
          </p>
          
          {/* Current Skills */}
          <div>
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Core Skills for this Role
            </h3>
            <div className="flex flex-wrap gap-2">
              {career.matchingSkills.slice(0, 8).map((skill, idx) => (
                <Badge
                  key={idx}
                  className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <Card className="p-6 md:p-8 mb-8 shadow-soft hover:shadow-hover transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            Learning Path
          </h2>
          <div className="space-y-6">
            {career.learningPath.map((phase, idx) => (
              <div key={idx} className="relative pl-8 border-l-2 border-primary/20 hover:border-primary/40 transition-colors">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{phase.phase}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {phase.duration}
                    </Badge>
                  </div>
                  <ul className="space-y-1 text-muted-foreground">
                    {phase.topics.map((topic, topicIdx) => (
                      <li key={topicIdx} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Next Skills to Learn */}
        <Card className="p-6 md:p-8 mb-8 shadow-soft hover:shadow-hover transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Recommended Next Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {career.nextSkills.map((skill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-gradient-to-br from-secondary/10 to-accent/10 hover:from-secondary/20 hover:to-accent/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="font-medium">{skill}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Learning Resources */}
        <Card className="p-6 md:p-8 mb-8 shadow-soft hover:shadow-hover transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-450">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-primary" />
            Learning Resources
          </h2>
          <div className="grid gap-4">
            {career.resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-soft"
                aria-label={`Open ${resource.name} - ${resource.type}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">
                      {resource.name}
                    </h3>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {resource.type}
                    </Badge>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </Card>

        {/* Career Growth */}
        <Card className="p-6 md:p-8 shadow-soft hover:shadow-hover transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
          <h2 className="text-2xl font-semibold mb-6">Career Growth Path</h2>
          <div className="space-y-3">
            {career.careerGrowth.map((level, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-semibold text-sm">
                  {idx + 1}
                </div>
                <span className="text-foreground">{level}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// Helper functions to generate detailed content
function getDetailedDescription(title: string): string {
  const descriptions: Record<string, string> = {
    "Full-Stack Developer": "Master both frontend and backend development to build complete, scalable web applications. Full-stack developers are versatile professionals who understand the entire development lifecycle.",
    "Frontend Developer": "Specialize in creating stunning, responsive user interfaces that provide exceptional user experiences. Frontend developers bring designs to life with modern web technologies.",
    "Backend Developer": "Build the server-side logic, databases, and APIs that power applications. Backend developers ensure data flows securely and efficiently.",
    "Data Scientist": "Transform raw data into actionable insights using statistics, machine learning, and data visualization. Data scientists drive data-driven decision making.",
    "UX/UI Designer": "Create intuitive, beautiful interfaces that users love. UX/UI designers blend psychology, design principles, and user research to craft delightful experiences.",
    "DevOps Engineer": "Bridge the gap between development and operations, automating deployment and ensuring system reliability. DevOps engineers enable rapid, stable releases.",
    "Mobile Developer": "Build native and cross-platform applications for iOS and Android. Mobile developers create apps that millions of users interact with daily.",
    "AI/ML Engineer": "Develop intelligent systems that can learn and adapt. AI/ML engineers are at the forefront of technological innovation.",
    "Cloud Architect": "Design and implement scalable, secure cloud infrastructure. Cloud architects enable businesses to leverage the power of cloud computing.",
    "Product Manager": "Drive product strategy and execution, balancing user needs with business goals. Product managers are the voice of the customer.",
  };
  return descriptions[title] || "An exciting career path with growing opportunities.";
}

function getLearningPath(title: string): { phase: string; duration: string; topics: string[] }[] {
  const paths: Record<string, { phase: string; duration: string; topics: string[] }[]> = {
    "Full-Stack Developer": [
      {
        phase: "Foundation",
        duration: "3-4 months",
        topics: ["HTML, CSS, JavaScript fundamentals", "Version control with Git", "Responsive design principles", "Basic algorithms and data structures"],
      },
      {
        phase: "Frontend Mastery",
        duration: "3-4 months",
        topics: ["React or Vue.js", "State management", "API integration", "Modern CSS frameworks"],
      },
      {
        phase: "Backend Development",
        duration: "4-5 months",
        topics: ["Node.js or Python", "Database design (SQL & NoSQL)", "RESTful API development", "Authentication & security"],
      },
      {
        phase: "Advanced Topics",
        duration: "Ongoing",
        topics: ["Microservices architecture", "Cloud deployment", "Testing & CI/CD", "Performance optimization"],
      },
    ],
    "Frontend Developer": [
      {
        phase: "Core Skills",
        duration: "2-3 months",
        topics: ["HTML5 semantic markup", "CSS3 and Flexbox/Grid", "JavaScript ES6+", "Browser DevTools"],
      },
      {
        phase: "Framework Proficiency",
        duration: "3-4 months",
        topics: ["React, Vue, or Angular", "Component-based architecture", "State management libraries", "Build tools (Webpack, Vite)"],
      },
      {
        phase: "Professional Development",
        duration: "Ongoing",
        topics: ["TypeScript", "Accessibility (a11y)", "Performance optimization", "Design systems"],
      },
    ],
  };

  return paths[title] || [
    {
      phase: "Foundation",
      duration: "3-6 months",
      topics: ["Core fundamentals", "Industry tools", "Best practices"],
    },
    {
      phase: "Intermediate",
      duration: "6-12 months",
      topics: ["Advanced concepts", "Real-world projects", "Collaboration"],
    },
    {
      phase: "Advanced",
      duration: "Ongoing",
      topics: ["Specialization", "Leadership", "Innovation"],
    },
  ];
}

function getResources(title: string): { name: string; type: string; url: string }[] {
  return [
    { name: "freeCodeCamp", type: "Interactive Course", url: "https://www.freecodecamp.org" },
    { name: "MDN Web Docs", type: "Documentation", url: "https://developer.mozilla.org" },
    { name: "Coursera Specializations", type: "Online Course", url: "https://www.coursera.org" },
    { name: "YouTube Tutorials", type: "Video Content", url: "https://www.youtube.com" },
    { name: "GitHub Projects", type: "Practice", url: "https://github.com/topics/" + title.toLowerCase().replace(/\s+/g, '-') },
  ];
}

function getCareerGrowth(title: string): string[] {
  const growthPaths: Record<string, string[]> = {
    "Full-Stack Developer": [
      "Junior Full-Stack Developer",
      "Mid-Level Full-Stack Developer",
      "Senior Full-Stack Developer",
      "Lead Developer / Tech Lead",
      "Engineering Manager / Solutions Architect",
    ],
    "Frontend Developer": [
      "Junior Frontend Developer",
      "Frontend Developer",
      "Senior Frontend Developer",
      "Frontend Architect / Lead",
      "Engineering Manager / Director of Engineering",
    ],
  };

  return growthPaths[title] || [
    "Entry Level",
    "Mid-Level Professional",
    "Senior Professional",
    "Lead / Principal",
    "Director / Executive",
  ];
}

export default CareerDetail;
