import { useAuth } from '@/hooks/useAuth';
import { useGuestMode } from '@/hooks/useGuestMode';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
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
  Play,
  Zap,
  Star,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { STREAM_LABELS, AcademicStream } from '@/types';

export default function Home() {
  const { user, profile, loading } = useAuth();
  const { isGuestMode, guestProfile } = useGuestMode();
  const navigate = useNavigate();

  const isAuthenticated = user || isGuestMode;
  const displayName = user ? profile?.full_name : guestProfile?.full_name;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow-purple mx-auto animate-pulse">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  // Hero for non-authenticated users
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen stars-bg">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
            <div className="text-center space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm animate-fade-in">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-muted-foreground">AI-Powered Career Guidance for India</span>
                <Badge variant="secondary" className="bg-secondary/20 text-secondary text-xs">NEW</Badge>
              </div>

              {/* Main heading */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
                <span className="text-gradient-purple">Navigate</span> Your
                <br />
                Career <span className="text-gradient-emerald">Galaxy</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                From confusion to clarity. PathFinder uses AI to guide Indian students 
                through streams, exams, and careers with personalized 3D roadmaps and expert mentorship.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button
                  size="lg"
                  className="btn-gradient text-primary-foreground px-8 h-14 text-lg shadow-lg hover:shadow-primary/25"
                  onClick={() => navigate('/auth')}
                >
                  <Rocket className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10 h-14 text-lg px-8"
                  onClick={() => navigate('/quiz')}
                >
                  <ClipboardList className="w-5 h-5 mr-2" />
                  Take Free Quiz
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-12">
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient-purple group-hover:scale-110 transition-transform">50K+</div>
                  <div className="text-sm text-muted-foreground mt-1">Students Guided</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient-emerald group-hover:scale-110 transition-transform">200+</div>
                  <div className="text-sm text-muted-foreground mt-1">Expert Mentors</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient-mixed group-hover:scale-110 transition-transform">4.9★</div>
                  <div className="text-sm text-muted-foreground mt-1">User Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Portals Section */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30">
              <Zap className="w-3 h-3 mr-1" /> Try Now
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              Experience <span className="text-gradient-purple">PathFinder</span>
            </h2>
            <p className="text-muted-foreground text-lg">Try our interactive demos - no signup required</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Student Demo Portal */}
            <Card className="glass-card-hover border-border/30 overflow-hidden group relative">
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-primary/90 text-primary-foreground">
                  <Star className="w-3 h-3 mr-1" /> Popular
                </Badge>
              </div>
              <div className="h-48 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute inset-0 stars-bg opacity-50" />
                <GraduationCap className="w-24 h-24 text-primary/60 group-hover:scale-110 group-hover:text-primary transition-all duration-500" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-display font-semibold mb-2">Student Portal</h3>
                  <p className="text-muted-foreground">
                    Take a career discovery quiz, get AI-powered roadmap, explore colleges, skills, and job opportunities.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-0">Career Quiz</Badge>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-0">3D Roadmap</Badge>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-0">AI Coach</Badge>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-0">Job Portal</Badge>
                </div>
                <Button className="w-full btn-gradient h-12 text-base" onClick={() => navigate('/quiz')}>
                  <Play className="w-5 h-5 mr-2" /> Start Student Demo
                </Button>
              </CardContent>
            </Card>

            {/* Mentor Demo Portal */}
            <Card className="glass-card-hover border-border/30 overflow-hidden group relative">
              <div className="absolute top-4 right-4 z-10">
                <Badge variant="outline" className="border-secondary/50 text-secondary">
                  <TrendingUp className="w-3 h-3 mr-1" /> Premium
                </Badge>
              </div>
              <div className="h-48 bg-gradient-to-br from-secondary/30 via-secondary/10 to-transparent flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute inset-0 stars-bg opacity-50" />
                <Briefcase className="w-24 h-24 text-secondary/60 group-hover:scale-110 group-hover:text-secondary transition-all duration-500" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-display font-semibold mb-2">Mentor Portal</h3>
                  <p className="text-muted-foreground">
                    Browse expert mentors, book 1:1 sessions, get personalized guidance from IITians and industry experts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-0">Expert Mentors</Badge>
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-0">1:1 Sessions</Badge>
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-0">Video Calls</Badge>
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-0">Career Advice</Badge>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-12 text-base border-secondary/50 text-secondary hover:bg-secondary/10" 
                  onClick={() => navigate('/mentors')}
                >
                  <Play className="w-5 h-5 mr-2" /> Explore Mentors
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              Why <span className="text-gradient-mixed">PathFinder</span>?
            </h2>
            <p className="text-muted-foreground text-lg">Powered by AI, designed for Indian students</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass-card-hover border-border/30 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-3 group-hover:neon-glow-purple transition-all">
                  <MessageSquare className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="font-display text-xl">The Oracle AI</CardTitle>
                <CardDescription className="text-base">
                  Chat with an empathetic AI counselor who understands JEE, NEET, CLAT, and Indian career paths.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card-hover border-border/30 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center mb-3 group-hover:neon-glow-emerald transition-all">
                  <Map className="w-7 h-7 text-secondary" />
                </div>
                <CardTitle className="font-display text-xl">3D Career Galaxy</CardTitle>
                <CardDescription className="text-base">
                  Visualize your career path as an interactive 3D galaxy. Drag, explore, and plan your future.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-card-hover border-border/30 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-3 group-hover:neon-glow-purple transition-all">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="font-display text-xl">Expert Mentors</CardTitle>
                <CardDescription className="text-base">
                  Connect with IITians, AIIMS doctors, and industry experts for personalized guidance.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-4xl mx-auto px-4 py-16">
          <Card className="glass-card border-primary/30 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
            <CardContent className="p-8 md:p-12 text-center relative">
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                Ready to discover your career path?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of students who found clarity with PathFinder's AI-powered guidance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="btn-gradient text-primary-foreground px-8 h-12"
                  onClick={() => navigate('/auth')}
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Dashboard for authenticated users (including guests)
  const firstName = displayName?.split(' ')[0] || 'Explorer';
  const progress = 35;
  const isGuest = isGuestMode && !user;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Welcome Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl md:text-4xl font-display font-bold">
            Welcome, <span className="text-gradient-purple">{firstName}</span>!
          </h1>
          {isGuest && (
            <Badge variant="secondary" className="bg-secondary/20 text-secondary text-sm">
              <Zap className="w-3 h-3 mr-1" /> Demo Mode
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground">
          {isGuest 
            ? "You're exploring PathFinder in demo mode. Sign up to save your progress!"
            : "Continue your journey to career clarity. Here's your progress so far."
          }
        </p>
      </div>

      {/* Guest Mode Banner */}
      {isGuest && (
        <Card className="glass-card border-secondary/30 bg-gradient-to-r from-secondary/10 via-transparent to-primary/10">
          <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="font-medium">Enjoying the demo?</p>
                <p className="text-sm text-muted-foreground">Sign up to save your progress and unlock all features</p>
              </div>
            </div>
            <Button onClick={() => navigate('/auth')} className="btn-gradient shrink-0">
              Create Free Account
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-card border-border/30 hover:neon-glow-purple transition-all cursor-pointer group" onClick={() => navigate('/roadmap')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{progress}%</p>
                <p className="text-xs text-muted-foreground">Roadmap Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30 hover:neon-glow-emerald transition-all cursor-pointer group" onClick={() => navigate('/coach')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">12</p>
                <p className="text-xs text-muted-foreground">AI Conversations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30 hover:neon-glow-purple transition-all cursor-pointer group" onClick={() => navigate('/dashboard')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold">5</p>
                <p className="text-xs text-muted-foreground">Resources Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/30 hover:neon-glow-emerald transition-all cursor-pointer group" onClick={() => navigate('/mentors')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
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
      {(profile?.stream || isGuest) && (
        <Card className="glass-card border-border/30">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm mb-2">
                  <Sparkles className="w-3 h-3" />
                  {profile?.stream ? STREAM_LABELS[profile.stream as AcademicStream] : 'PCM Stream (Demo)'}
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
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple group-hover:scale-110 transition-all">
                <ClipboardList className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Take Quiz</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Discover your career path
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Start now <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/coach">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple group-hover:scale-110 transition-all">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Ask The Oracle</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Get AI career advice
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Start chatting <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/roadmap">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:neon-glow-emerald group-hover:scale-110 transition-all">
                <Map className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Explore Galaxy</h3>
              <p className="text-sm text-muted-foreground mb-3">
                View your 3D roadmap
              </p>
              <div className="flex items-center text-secondary text-sm font-medium">
                View roadmap <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/mentors">
          <Card className="glass-card-hover border-border/30 h-full cursor-pointer group">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow-purple group-hover:scale-110 transition-all">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold mb-1">Find a Mentor</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Book expert sessions
              </p>
              <div className="flex items-center text-primary text-sm font-medium">
                Browse mentors <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Dashboard Link */}
      <Card className="glass-card border-secondary/30 bg-gradient-to-r from-secondary/5 via-transparent to-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary/30 to-primary/30 flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold">AI-Powered Dashboard</h3>
                <p className="text-sm text-muted-foreground">
                  View personalized recommendations, courses, jobs, and more based on your profile
                </p>
              </div>
            </div>
            <Link to="/dashboard">
              <Button className="btn-gradient shrink-0">
                <CheckCircle2 className="w-4 h-4 mr-2" /> View Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
