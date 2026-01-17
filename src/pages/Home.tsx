import { useAuth } from '@/hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Map, 
  Users, 
  Sparkles, 
  ArrowRight, 
  Trophy,
  Target,
  Rocket,
  BookOpen,
  GraduationCap,
  Briefcase,
  ClipboardList,
  Play
} from 'lucide-react';
import { STREAM_LABELS, AcademicStream } from '@/types';

export default function Home() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Hero for non-authenticated users
  if (!user) {
    return (
      <div className="min-h-screen stars-bg">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
            <div className="text-center space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">AI-Powered Career Guidance</span>
              </div>

              {/* Main heading */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
                <span className="text-gradient-purple">Navigate</span> Your
                <br />
                Career <span className="text-gradient-emerald">Galaxy</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                From confusion to clarity. PathFinder uses AI to guide Indian students 
                through streams, exams, and careers with personalized 3D roadmaps and expert mentorship.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="btn-gradient text-primary-foreground px-8"
                  onClick={() => navigate('/auth')}
                >
                  <Rocket className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border/50 hover:bg-muted/50"
                  onClick={() => navigate('/quiz')}
                >
                  <ClipboardList className="w-5 h-5 mr-2" />
                  Take Career Quiz
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-md mx-auto pt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-gradient-purple">50K+</div>
                  <div className="text-sm text-muted-foreground">Students Guided</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-gradient-emerald">200+</div>
                  <div className="text-sm text-muted-foreground">Expert Mentors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-gradient-mixed">4.9★</div>
                  <div className="text-sm text-muted-foreground">User Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Portals Section */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Experience <span className="text-gradient-purple">PathFinder</span>
            </h2>
            <p className="text-muted-foreground">Try our demo portals to see the platform in action</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Student Demo Portal */}
            <Card className="glass-card-hover border-border/30 overflow-hidden group">
              <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <GraduationCap className="w-20 h-20 text-primary/50 group-hover:scale-110 transition-transform" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-display font-semibold mb-2">Student Portal Demo</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Take a career discovery quiz, get AI-powered roadmap, explore colleges, skills, and job opportunities.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">Career Quiz</span>
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">3D Roadmap</span>
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">AI Coach</span>
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">Job Portal</span>
                </div>
                <Button className="w-full btn-gradient" onClick={() => navigate('/quiz')}>
                  <Play className="w-4 h-4 mr-2" /> Start Student Demo
                </Button>
              </CardContent>
            </Card>

            {/* Mentor Demo Portal */}
            <Card className="glass-card-hover border-border/30 overflow-hidden group">
              <div className="h-40 bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <Briefcase className="w-20 h-20 text-secondary/50 group-hover:scale-110 transition-transform" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-display font-semibold mb-2">Mentor Portal Demo</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Browse expert mentors, book 1:1 sessions, get personalized guidance from IITians and industry experts.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-secondary/10 text-secondary rounded text-xs">Expert Mentors</span>
                  <span className="px-2 py-1 bg-secondary/10 text-secondary rounded text-xs">1:1 Sessions</span>
                  <span className="px-2 py-1 bg-secondary/10 text-secondary rounded text-xs">Video Calls</span>
                  <span className="px-2 py-1 bg-secondary/10 text-secondary rounded text-xs">Premium Access</span>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90" onClick={() => navigate('/mentors')}>
                  <Play className="w-4 h-4 mr-2" /> Explore Mentors
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass-card-hover border-border/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-2">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-display">The Oracle AI</CardTitle>
                <CardDescription>
                  Chat with an empathetic AI counselor who understands JEE, NEET, CLAT, and Indian career paths.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card-hover border-border/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-2">
                  <Map className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle className="font-display">3D Career Galaxy</CardTitle>
                <CardDescription>
                  Visualize your career path as an interactive 3D galaxy. Drag, explore, and plan your future.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card-hover border-border/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-display">Expert Mentors</CardTitle>
                <CardDescription>
                  Connect with IITians, AIIMS doctors, and industry experts for personalized guidance.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard for authenticated users
  const firstName = profile?.full_name?.split(' ')[0] || 'Student';
  const progress = 35; // Mock progress

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-display font-bold">
          Welcome back, <span className="text-gradient-purple">{firstName}</span>!
        </h1>
        <p className="text-muted-foreground">
          Continue your journey to career clarity. Here's your progress so far.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{progress}%</p>
                <p className="text-xs text-muted-foreground">Roadmap Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">12</p>
                <p className="text-xs text-muted-foreground">AI Conversations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">5</p>
                <p className="text-xs text-muted-foreground">Resources Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">3</p>
                <p className="text-xs text-muted-foreground">Milestones Done</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stream Badge & Progress */}
      {profile?.stream && (
        <Card className="glass-card border-border/30">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm mb-2">
                  <Sparkles className="w-3 h-3" />
                  {STREAM_LABELS[profile.stream as AcademicStream]}
                </div>
                <h3 className="text-lg font-display font-semibold">Your Career Roadmap</h3>
                <p className="text-sm text-muted-foreground">
                  You're making great progress! Complete more milestones to unlock new opportunities.
                </p>
              </div>
              <div className="w-full md:w-64">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="font-medium text-primary">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-4 gap-4">
        <Link to="/quiz">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple transition-all">
                <ClipboardList className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Take Quiz</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Discover your career path
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Start now <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/coach">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple transition-all">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Ask The Oracle</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Get AI career advice
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Start chatting <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/roadmap">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:neon-glow-emerald transition-all">
                <Map className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Explore Galaxy</h3>
              <p className="text-sm text-muted-foreground mb-3">
                View your 3D roadmap
              </p>
              <div className="flex items-center text-secondary text-sm font-medium">
                View roadmap <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/mentors">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple transition-all">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Find a Mentor</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Book expert sessions
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Browse mentors <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Dashboard Link for users who took quiz */}
      <Card className="glass-card border-secondary/30 bg-secondary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Your AI Dashboard</h3>
                <p className="text-sm text-muted-foreground">
                  Access personalized skills, courses, college suggestions, and job opportunities based on your profile.
                </p>
              </div>
            </div>
            <Button className="bg-secondary hover:bg-secondary/90" onClick={() => navigate('/dashboard')}>
              Open Dashboard <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Onboarding prompt if stream not selected */}
      {!profile?.stream && (
        <Card className="glass-card border-primary/30 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-1">Complete Your Profile</h3>
                  <p className="text-sm text-muted-foreground">
                    Take our career quiz to get personalized recommendations and unlock your 3D roadmap.
                  </p>
                </div>
              </div>
              <Button className="btn-gradient text-primary-foreground" onClick={() => navigate('/quiz')}>
                Take Career Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
