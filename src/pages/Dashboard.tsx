import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import { 
  Users, 
  Lightbulb, 
  BookOpen, 
  TrendingUp, 
  GraduationCap, 
  Briefcase,
  ExternalLink,
  Star,
  MapPin,
  Calendar,
  FileText,
  Video,
  Target,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data based on quiz results
const SKILL_SUGGESTIONS = [
  { name: 'Python Programming', platform: 'Coursera', duration: '4 weeks', level: 'Beginner', url: '#' },
  { name: 'Data Structures & Algorithms', platform: 'Udemy', duration: '8 weeks', level: 'Intermediate', url: '#' },
  { name: 'Problem Solving', platform: 'LeetCode', duration: 'Ongoing', level: 'All Levels', url: '#' },
  { name: 'Communication Skills', platform: 'LinkedIn Learning', duration: '2 weeks', level: 'Beginner', url: '#' },
];

const COURSE_SUGGESTIONS = [
  { title: 'JEE Main Complete Course', platform: 'Unacademy', rating: 4.8, price: '₹15,000/year', image: '/placeholder.svg' },
  { title: 'Physics Wallah NEET', platform: 'PW', rating: 4.9, price: '₹9,999/year', image: '/placeholder.svg' },
  { title: 'Web Development Bootcamp', platform: 'Udemy', rating: 4.7, price: '₹499', image: '/placeholder.svg' },
  { title: 'Machine Learning A-Z', platform: 'Coursera', rating: 4.6, price: 'Free Audit', image: '/placeholder.svg' },
];

const INDUSTRY_INSIGHTS = [
  { title: 'Tech Hiring Trends 2025', source: 'Economic Times', date: 'Jan 15, 2025', type: 'Article' },
  { title: 'Top 10 Skills for Data Science', source: 'Analytics India', date: 'Jan 12, 2025', type: 'Report' },
  { title: 'NEET 2025 Exam Pattern Changes', source: 'NTA', date: 'Jan 10, 2025', type: 'Official' },
  { title: 'Startup Ecosystem Growth in India', source: 'YourStory', date: 'Jan 8, 2025', type: 'News' },
];

const COLLEGE_SUGGESTIONS = [
  { name: 'IIT Delhi', location: 'New Delhi', ranking: '#1 Engineering', cutoff: 'JEE Rank < 500', type: 'Government' },
  { name: 'IIT Bombay', location: 'Mumbai', ranking: '#2 Engineering', cutoff: 'JEE Rank < 600', type: 'Government' },
  { name: 'BITS Pilani', location: 'Rajasthan', ranking: '#3 Private', cutoff: 'BITSAT > 350', type: 'Private' },
  { name: 'NIT Trichy', location: 'Tamil Nadu', ranking: '#1 NIT', cutoff: 'JEE Rank < 3000', type: 'Government' },
];

const JOB_LISTINGS = [
  { title: 'Software Engineer Intern', company: 'Google', location: 'Bangalore', type: 'Internship', posted: '2 days ago' },
  { title: 'Data Analyst', company: 'Microsoft', location: 'Hyderabad', type: 'Full-time', posted: '1 week ago' },
  { title: 'Product Manager Intern', company: 'Amazon', location: 'Remote', type: 'Internship', posted: '3 days ago' },
  { title: 'Frontend Developer', company: 'Flipkart', location: 'Bangalore', type: 'Full-time', posted: '5 days ago' },
];

const INTERVIEW_PREP = [
  { topic: 'Data Structures', questions: 150, difficulty: 'Medium', progress: 45 },
  { topic: 'System Design', questions: 50, difficulty: 'Hard', progress: 20 },
  { topic: 'Behavioral Questions', questions: 30, difficulty: 'Easy', progress: 70 },
  { topic: 'Aptitude & Reasoning', questions: 100, difficulty: 'Medium', progress: 55 },
];

export default function Dashboard() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader 
        title="Your Career Dashboard" 
        subtitle="AI-powered recommendations based on your quiz results"
        backTo="/"
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted/50 p-1 flex-wrap h-auto gap-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Overview
          </TabsTrigger>
          <TabsTrigger value="mentors" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="w-4 h-4 mr-1.5" /> Mentors
          </TabsTrigger>
          <TabsTrigger value="skills" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Lightbulb className="w-4 h-4 mr-1.5" /> Skills
          </TabsTrigger>
          <TabsTrigger value="courses" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <BookOpen className="w-4 h-4 mr-1.5" /> Courses
          </TabsTrigger>
          <TabsTrigger value="insights" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <TrendingUp className="w-4 h-4 mr-1.5" /> Insights
          </TabsTrigger>
          <TabsTrigger value="colleges" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <GraduationCap className="w-4 h-4 mr-1.5" /> Colleges
          </TabsTrigger>
          <TabsTrigger value="jobs" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Briefcase className="w-4 h-4 mr-1.5" /> Jobs
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-purple transition-all" onClick={() => setActiveTab('mentors')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">12</p>
                  <p className="text-sm text-muted-foreground">Matched Mentors</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-emerald transition-all" onClick={() => setActiveTab('skills')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Skills to Learn</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-purple transition-all" onClick={() => setActiveTab('courses')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">24</p>
                  <p className="text-sm text-muted-foreground">Courses Found</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-emerald transition-all" onClick={() => setActiveTab('jobs')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">156</p>
                  <p className="text-sm text-muted-foreground">Job Matches</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Access Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass-card border-border/30">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Your Roadmap Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Current Milestone</span>
                  <Badge variant="secondary">JEE Preparation</Badge>
                </div>
                <div className="space-y-2">
                  {['Choose Stream', 'Start Preparation', 'Mock Tests', 'Final Exam'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs",
                        i < 2 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
                      )}>
                        {i < 2 ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className={i < 2 ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                    </div>
                  ))}
                </div>
                <Link to="/roadmap">
                  <Button className="w-full" variant="outline">
                    View Full Roadmap <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/30">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI Coach Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Based on your quiz, I recommend focusing on JEE Main preparation. Here are your next steps:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Complete NCERT syllabus for Physics & Chemistry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Practice 50 problems daily from HC Verma</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Join a test series for weekly assessments</span>
                  </li>
                </ul>
                <Link to="/coach">
                  <Button className="w-full btn-gradient">
                    Chat with AI Coach <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Mentors Tab */}
        <TabsContent value="mentors">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Mentors matched to your career goals</p>
              <Link to="/mentors">
                <Button variant="outline" size="sm">View All <ExternalLink className="w-3 h-3 ml-1.5" /></Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="glass-card border-border/30">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="font-display font-bold">M{i}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">Mentor Name {i}</h4>
                        <p className="text-xs text-muted-foreground">IIT Delhi | 5 yrs exp</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5 mb-3">
                      <Badge variant="secondary" className="text-xs">JEE</Badge>
                      <Badge variant="secondary" className="text-xs">Physics</Badge>
                    </div>
                    <Button size="sm" className="w-full">Book Session</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills">
          <div className="grid md:grid-cols-2 gap-4">
            {SKILL_SUGGESTIONS.map((skill) => (
              <Card key={skill.name} className="glass-card border-border/30">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{skill.name}</h4>
                    <Badge variant="outline">{skill.level}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span>{skill.platform}</span>
                    <span>•</span>
                    <span>{skill.duration}</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Start Learning <ExternalLink className="w-3 h-3 ml-1.5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURSE_SUGGESTIONS.map((course) => (
              <Card key={course.title} className="glass-card border-border/30 overflow-hidden">
                <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-primary/50" />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-sm mb-1 line-clamp-2">{course.title}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{course.platform}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs">{course.rating}</span>
                    </div>
                    <span className="text-xs font-medium text-primary">{course.price}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Industry Insights Tab */}
        <TabsContent value="insights">
          <div className="space-y-4">
            {INDUSTRY_INSIGHTS.map((insight) => (
              <Card key={insight.title} className="glass-card border-border/30">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{insight.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{insight.source}</span>
                      <span>•</span>
                      <span>{insight.date}</span>
                    </div>
                  </div>
                  <Badge variant="secondary">{insight.type}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Colleges Tab */}
        <TabsContent value="colleges">
          <div className="grid md:grid-cols-2 gap-4">
            {COLLEGE_SUGGESTIONS.map((college) => (
              <Card key={college.name} className="glass-card border-border/30">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{college.name}</h4>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {college.location}
                      </div>
                    </div>
                    <Badge variant={college.type === 'Government' ? 'default' : 'secondary'}>
                      {college.type}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-3">
                    <span className="text-primary font-medium">{college.ranking}</span>
                    <span className="text-muted-foreground">{college.cutoff}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Jobs Tab */}
        <TabsContent value="jobs" className="space-y-6">
          {/* Interview Prep Section */}
          <Card className="glass-card border-border/30">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Interview Preparation
              </CardTitle>
              <CardDescription>Track your interview prep progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {INTERVIEW_PREP.map((topic) => (
                  <div key={topic.topic} className="p-4 rounded-lg bg-muted/30 border border-border/30">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium text-sm">{topic.topic}</h5>
                      <Badge variant="outline" className="text-xs">{topic.difficulty}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{topic.questions} questions</p>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-secondary" 
                        style={{ width: `${topic.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-right mt-1 text-muted-foreground">{topic.progress}%</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Job Listings */}
          <div>
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Job Opportunities
            </h3>
            <div className="space-y-3">
              {JOB_LISTINGS.map((job) => (
                <Card key={job.title} className="glass-card border-border/30">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{job.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{job.company}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <Badge variant={job.type === 'Internship' ? 'secondary' : 'default'}>{job.type}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">{job.posted}</p>
                      </div>
                      <Button size="sm">Apply</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
