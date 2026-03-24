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
  BookOpen,
  GraduationCap,
  Brain
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

type Option = {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type QuestionNode = {
  id: string;
  question: string;
  type: 'single' | 'multi';
  category: string;
  options: Option[];
  next: (answerData: any) => string | null;
};

const QUIZ_FLOW: Record<string, QuestionNode> = {
  q1_level: {
    id: 'q1_level',
    question: "Where are you currently?",
    type: 'single',
    category: 'foundation',
    options: [
      { id: 'school', label: 'School (Preparing for JEE)', icon: BookOpen },
      { id: 'college', label: 'College (Engineering student)', icon: GraduationCap },
    ],
    next: (ans) => ans === 'school' ? 'q2_school' : 'q2_college',
  },
  
  // ================= FLOW A: SCHOOL (JEE FOCUS) =================
  q2_school: {
    id: 'q2_school', question: "What is your current class?", type: 'single', category: 'Phase: School',
    options: [{ id: '11', label: 'Class 11' }, { id: '12', label: 'Class 12' }, { id: 'dropper', label: 'Dropper' }],
    next: () => 'q3_school',
  },
  q3_school: {
    id: 'q3_school', question: "What is your target?", type: 'single', category: 'Phase: School',
    options: [{ id: 'mains', label: 'JEE Main' }, { id: 'mains_adv', label: 'JEE Main + Advanced' }],
    next: () => 'q4_school',
  },
  q4_school: {
    id: 'q4_school', question: "Your current preparation level?", type: 'single', category: 'Phase: School',
    options: [{ id: 'beginner', label: 'Beginner' }, { id: 'intermediate', label: 'Intermediate' }, { id: 'advanced', label: 'Advanced' }],
    next: () => 'q5_school',
  },
  q5_school: {
    id: 'q5_school', question: "Which subject is your weakest?", type: 'single', category: 'Phase: School',
    options: [{ id: 'physics', label: 'Physics' }, { id: 'chemistry', label: 'Chemistry' }, { id: 'maths', label: 'Mathematics' }],
    next: () => 'q6_school',
  },
  q6_school: {
    id: 'q6_school', question: "How are you preparing?", type: 'single', category: 'Phase: School',
    options: [{ id: 'offline', label: 'Offline coaching' }, { id: 'online', label: 'Online coaching' }, { id: 'self', label: 'Self-study' }],
    next: () => 'q7_school',
  },
  q7_school: {
    id: 'q7_school', question: "Which resources are you using?", type: 'multi', category: 'Phase: School',
    options: [{ id: 'coaching', label: 'Coaching material' }, { id: 'ncert', label: 'NCERT' }, { id: 'reference', label: 'Reference books' }, { id: 'youtube', label: 'YouTube' }, { id: 'none', label: 'None' }],
    next: () => 'q8_school',
  },
  q8_school: {
    id: 'q8_school', question: "Daily study hours?", type: 'single', category: 'Phase: School',
    options: [{ id: '3-4', label: '3–4 hours' }, { id: '5-6', label: '5–6 hours' }, { id: '7-9', label: '7–9 hours' }, { id: '10+', label: '10+ hours' }],
    next: () => 'q9_school',
  },
  q9_school: {
    id: 'q9_school', question: "Mock test frequency?", type: 'single', category: 'Phase: School',
    options: [{ id: 'weekly', label: 'Weekly' }, { id: 'occasionally', label: 'Occasionally' }, { id: 'rarely', label: 'Rarely' }, { id: 'never', label: 'Never' }],
    next: () => 'q10_school',
  },
  q10_school: {
    id: 'q10_school', question: "Have you started coding?", type: 'single', category: 'Phase: School',
    options: [{ id: 'yes', label: 'Yes (consistent)' }, { id: 'started', label: 'Started but inconsistent' }, { id: 'no', label: 'Not started' }],
    next: () => null, // Finish Quiz
  },

  // ================= FLOW B: COLLEGE (TECH SKILLS FOCUS) =================
  q2_college: {
    id: 'q2_college', question: "Which year are you in?", type: 'single', category: 'Phase: College',
    options: [{ id: '1st', label: '1st year' }, { id: '2nd', label: '2nd year' }, { id: '3rd', label: '3rd year' }, { id: '4th', label: '4th year' }],
    next: () => 'q3_college',
  },
  q3_college: {
    id: 'q3_college', question: "What is your primary goal?", type: 'single', category: 'Phase: College',
    options: [{ id: 'placements', label: 'Placements' }, { id: 'internships', label: 'Internships' }, { id: 'freelancing', label: 'Freelancing' }, { id: 'startup', label: 'Startup' }],
    next: () => 'q4_college',
  },
  q4_college: {
    id: 'q4_college', question: "Which fields are you interested in?", type: 'multi', category: 'Phase: College',
    options: [
      { id: 'web', label: 'Web Development' }, 
      { id: 'app', label: 'App Development' }, 
      { id: 'ai', label: 'Data Science / AI' }, 
      { id: 'cyber', label: 'Cybersecurity' },
      { id: 'cloud', label: 'Cloud Computing' },
      { id: 'devops', label: 'DevOps' },
      { id: 'cp', label: 'Competitive Programming' },
      { id: 'game', label: 'Game Development' }
    ],
    next: () => 'q5_college',
  },
  q5_college: {
    id: 'q5_college', question: "Your coding level?", type: 'single', category: 'Phase: College',
    options: [{ id: 'beginner', label: 'Beginner' }, { id: 'basic', label: 'Basic' }, { id: 'intermediate', label: 'Intermediate' }, { id: 'advanced', label: 'Advanced' }],
    next: () => 'q6_college',
  },
  q6_college: {
    id: 'q6_college', question: "Preferred programming language(s)?", type: 'multi', category: 'Phase: College',
    options: [{ id: 'cpp', label: 'C++' }, { id: 'python', label: 'Python' }, { id: 'java', label: 'Java' }, { id: 'js', label: 'JavaScript' }, { id: 'notsure', label: 'Not sure' }],
    next: () => 'q7_college',
  },
  q7_college: {
    id: 'q7_college', question: "How many hours can you give daily for skill building?", type: 'single', category: 'Phase: College',
    options: [{ id: '1-2', label: '1–2 hours' }, { id: '3-4', label: '3–4 hours' }, { id: '5+', label: '5+ hours' }],
    next: () => 'q8_college',
  },
  q8_college: {
    id: 'q8_college', question: "Do you have project experience?", type: 'single', category: 'Phase: College',
    options: [{ id: 'no', label: 'No projects' }, { id: '1-2', label: '1–2 basic projects' }, { id: 'multiple', label: 'Multiple projects' }, { id: 'advanced', label: 'Advanced / real-world projects' }],
    next: () => 'q9_college',
  },
  q9_college: {
    id: 'q9_college', question: "What is your biggest challenge right now?", type: 'single', category: 'Phase: College',
    options: [{ id: 'not_sure', label: 'Not sure where to start' }, { id: 'inconsistent', label: 'Inconsistent' }, { id: 'no_guidance', label: 'No guidance' }, { id: 'no_time', label: 'Lack of time' }, { id: 'dsa_hard', label: 'DSA is difficult' }],
    next: () => 'q10_college',
  },
  q10_college: {
    id: 'q10_college', question: "What kind of roadmap do you prefer?", type: 'single', category: 'Phase: College',
    options: [{ id: 'step', label: 'Structured step-by-step' }, { id: 'project', label: 'Project-based' }, { id: 'mix', label: 'Mix of both' }],
    next: () => null, // Finish Quiz
  },
};

export default function Quiz() {
  const navigate = useNavigate();
  const { updateProfile, user } = useAuth();
  
  // State for navigating the quiz graph
  const [history, setHistory] = useState<string[]>(['q1_level']);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentQuestionId = history[history.length - 1];
  const question = QUIZ_FLOW[currentQuestionId];
  
  // Progress calculation (10 questions max depth)
  const progress = (history.length / 10) * 100;

  const handleOptionToggle = (optionId: string) => {
    if (question.type === 'single') {
      // For Single Select, update answer AND automatically navigate to next
      setAnswers({ ...answers, [question.id]: optionId });
      
      const nextQuestionId = question.next(optionId);
      if (nextQuestionId) {
        setTimeout(() => setHistory([...history, nextQuestionId]), 300);
      } else {
        finishQuiz({ ...answers, [question.id]: optionId });
      }
    } else {
      // For Multi Select, toggle item in array
      const current = (answers[question.id] as string[]) || [];
      let newAns;
      
      if (optionId === 'none' || optionId === 'notsure') {
         // Exclusive options - clear others
         newAns = current.includes(optionId) ? [] : [optionId];
      } else {
         // Normal toggle - clear exclusive options if checking normal ones
         const filtered = current.filter(id => id !== 'none' && id !== 'notsure');
         newAns = current.includes(optionId) 
           ? filtered.filter(id => id !== optionId) 
           : [...filtered, optionId];
      }
      
      setAnswers({ ...answers, [question.id]: newAns });
    }
  };

  const handleNextMulti = () => {
    const nextQuestionId = question.next(answers[question.id]);
    if (nextQuestionId) {
      setHistory([...history, nextQuestionId]);
    } else {
      finishQuiz(answers);
    }
  };

  const finishQuiz = async (finalAnswers: Record<string, string | string[]>) => {
    setIsAnalyzing(true);
    
    // Save locally
    localStorage.setItem('quizAnswers', JSON.stringify(finalAnswers));
    
    // Save to Supabase if authenticated
    if (user) {
       await updateProfile({ onboarding_completed: true, quiz_data: finalAnswers }); 
    }

    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setHistory(newHistory);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 stars-bg">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto neon-glow-purple animate-pulse">
            <Brain className="w-12 h-12 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-display font-bold">Analyzing Your Profile...</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Our AI is generating a highly personalized roadmap tailored to your specific engineering goals.
          </p>
          <div className="w-64 mx-auto">
            <Progress value={95} className="h-2" />
          </div>
        </div>
      </div>
    );
  }

  // Determine if current question is answerable (has valid selection)
  const isMultiReady = question.type === 'multi' && 
                       Array.isArray(answers[question.id]) && 
                       (answers[question.id] as string[]).length > 0;

  return (
    <div className="min-h-screen p-6 stars-bg">
      <div className="max-w-2xl mx-auto pt-8">
        <PageHeader 
          title="Engineering Career Quiz" 
          subtitle="Map your journey from school/college to your dream engineering role"
          showBack={history.length === 1}
          backTo="/"
        />

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Step {history.length}</span>
            <span className="text-primary font-medium">{Math.min(100, Math.round(progress))}% Complete</span>
          </div>
          <Progress value={Math.min(100, progress)} className="h-2" />
        </div>

        {/* Question */}
        <Card className="glass-card border-border/30 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <CardContent className="p-6">
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex flex-row items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{question.category}</span>
              </div>
              {question.type === 'multi' && (
                <span className="text-xs text-primary/80 font-medium">(Select all that apply)</span>
              )}
            </div>
            <h2 className="text-xl md:text-2xl font-display font-semibold">{question.question}</h2>
          </CardContent>
        </Card>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => {
            let isSelected = false;
            if (question.type === 'multi') {
              isSelected = Array.isArray(answers[question.id]) && (answers[question.id] as string[]).includes(option.id);
            } else {
              isSelected = answers[question.id] === option.id;
            }

            const Icon = option.icon;
            
            return (
              <button
                key={option.id}
                onClick={() => handleOptionToggle(option.id)}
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
                
                {/* Multi-select checkbox visual indication */}
                {question.type === 'multi' && !Icon && (
                  <div className={cn(
                    "w-6 h-6 rounded border flex items-center justify-center transition-colors shrink-0",
                    isSelected ? "bg-primary border-primary" : "border-muted-foreground group-hover:border-primary/50"
                  )}>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                  </div>
                )}

                <span className="flex-1 font-medium">{option.label}</span>
                {isSelected && question.type === 'single' && <CheckCircle2 className="w-5 h-5 text-primary" />}
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between mt-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={history.length === 1}
          >
            Previous
          </Button>

          {/* Show a dedicated Next button ONLY for multi-select (since single-select auto-advances) */}
          {question.type === 'multi' && (
            <Button
              className="btn-gradient"
              disabled={!isMultiReady}
              onClick={handleNextMulti}
            >
              {question.next(answers[question.id]) === null ? 'Generate Roadmap' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
