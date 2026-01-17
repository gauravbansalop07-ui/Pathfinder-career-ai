import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PageHeader } from '@/components/PageHeader';
import { cn } from '@/lib/utils';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2,
  Code,
  Stethoscope,
  TrendingUp,
  Palette,
  Briefcase,
  GraduationCap,
  Rocket,
  Brain
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: { id: string; label: string; icon?: React.ComponentType<{ className?: string }> }[];
  category: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What's your current academic level?",
    category: 'level',
    options: [
      { id: 'class10', label: 'Class 10 (Board Exams)' },
      { id: 'class11', label: 'Class 11' },
      { id: 'class12', label: 'Class 12 (Board + Entrance)' },
      { id: 'graduate', label: 'Graduate / Diploma' },
      { id: 'working', label: 'Working Professional' },
    ],
  },
  {
    id: 2,
    question: "Which subjects do you enjoy the most?",
    category: 'stream',
    options: [
      { id: 'pcm', label: 'Physics, Chemistry, Maths', icon: Code },
      { id: 'pcb', label: 'Physics, Chemistry, Biology', icon: Stethoscope },
      { id: 'commerce', label: 'Commerce & Economics', icon: TrendingUp },
      { id: 'arts', label: 'Arts & Humanities', icon: Palette },
    ],
  },
  {
    id: 3,
    question: "What type of work environment excites you?",
    category: 'environment',
    options: [
      { id: 'technical', label: 'Technical & Problem-solving' },
      { id: 'creative', label: 'Creative & Design-focused' },
      { id: 'people', label: 'People & Communication' },
      { id: 'research', label: 'Research & Analysis' },
    ],
  },
  {
    id: 4,
    question: "What's your primary career goal?",
    category: 'goal',
    options: [
      { id: 'iit', label: 'IIT / Top Engineering College', icon: GraduationCap },
      { id: 'medical', label: 'Medical (AIIMS/NEET)', icon: Stethoscope },
      { id: 'civil', label: 'Civil Services (UPSC)', icon: Briefcase },
      { id: 'startup', label: 'Entrepreneurship / Startup', icon: Rocket },
      { id: 'corporate', label: 'Corporate Career', icon: TrendingUp },
      { id: 'creative', label: 'Creative Industry', icon: Palette },
    ],
  },
  {
    id: 5,
    question: "How do you prefer to learn new things?",
    category: 'learning',
    options: [
      { id: 'video', label: 'Video courses (YouTube, Udemy)' },
      { id: 'reading', label: 'Books & Articles' },
      { id: 'hands-on', label: 'Hands-on Projects' },
      { id: 'mentor', label: '1:1 Mentorship' },
    ],
  },
  {
    id: 6,
    question: "What skills do you want to develop?",
    category: 'skills',
    options: [
      { id: 'coding', label: 'Programming & Coding', icon: Code },
      { id: 'communication', label: 'Communication & Leadership' },
      { id: 'analytics', label: 'Data & Analytics', icon: Brain },
      { id: 'design', label: 'Design & Creativity', icon: Palette },
    ],
  },
];

export default function Quiz() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;
  const question = QUIZ_QUESTIONS[currentQuestion];

  const handleAnswer = (answerId: string) => {
    setAnswers(prev => ({ ...prev, [question.id]: answerId }));
    
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion(prev => prev + 1), 300);
    } else {
      // Quiz complete - analyze and redirect
      setIsAnalyzing(true);
      setTimeout(() => {
        // Store answers in localStorage for dashboard
        localStorage.setItem('quizAnswers', JSON.stringify(answers));
        navigate('/dashboard');
      }, 2000);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 stars-bg">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto neon-glow-purple animate-pulse">
            <Brain className="w-12 h-12 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-display font-bold">Analyzing Your Responses...</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Our AI is creating a personalized career roadmap based on your interests, goals, and learning preferences.
          </p>
          <div className="w-64 mx-auto">
            <Progress value={75} className="h-2" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 stars-bg">
      <div className="max-w-2xl mx-auto">
        <PageHeader 
          title="Career Discovery Quiz" 
          subtitle="Help us understand your goals and preferences"
          showBack={currentQuestion > 0}
          backTo={currentQuestion > 0 ? undefined : '/'}
        />

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}</span>
            <span className="text-primary font-medium">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question */}
        <Card className="glass-card border-border/30 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{question.category}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-display font-semibold">{question.question}</h2>
          </CardContent>
        </Card>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = answers[question.id] === option.id;
            const Icon = option.icon;
            
            return (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className={cn(
                  "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
                  "flex items-center gap-4 group",
                  isSelected 
                    ? "border-primary bg-primary/10 neon-glow-purple" 
                    : "border-border/50 bg-card/50 hover:border-primary/50 hover:bg-primary/5"
                )}
              >
                {Icon && (
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted group-hover:bg-primary/20"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                )}
                <span className="flex-1 font-medium">{option.label}</span>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-primary" />}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          <Button
            className="btn-gradient"
            disabled={!answers[question.id]}
            onClick={() => handleAnswer(answers[question.id])}
          >
            {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
