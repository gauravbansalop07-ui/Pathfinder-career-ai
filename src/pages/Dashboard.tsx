import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/PageHeader';
import { useAuth } from '@/hooks/useAuth';
import { 
  Users, Lightbulb, BookOpen, TrendingUp, GraduationCap, Briefcase, ExternalLink, Star, MapPin, FileText, Target, CheckCircle2, Clock, ArrowRight, Sparkles 
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Shared Mock Data Generation Based on Quiz
const getPersonalizedData = (quizData: any) => {
  const isSchool = quizData?.q1_level === 'school';
  const isCollege = quizData?.q1_level === 'college';

  const techLanguage = isCollege && Array.isArray(quizData?.q6_college) && quizData.q6_college.length > 0 && quizData.q6_college[0] !== 'notsure'
    ? quizData.q6_college[0].toUpperCase()
    : 'Software';
  
  const fieldMapping: Record<string, string> = { web: 'Web', app: 'App', ai: 'AI / ML', cyber: 'Security', cloud: 'Cloud', devops: 'DevOps', cp: 'Competitive Programming', game: 'Game' };
  const collegeField = isCollege && Array.isArray(quizData?.q4_college) && quizData.q4_college.length > 0 
    ? fieldMapping[quizData.q4_college[0]] || 'Software'
    : 'Software';

  const weakSubject = isSchool && quizData?.q5_school 
    ? quizData.q5_school.charAt(0).toUpperCase() + quizData.q5_school.slice(1)
    : 'Physics';

  return {
    skills: isSchool 
      ? [
          { name: `${weakSubject} Improvement Plan`, platform: 'Targeted Practice', duration: 'Daily', level: 'Advanced', url: '#' },
          { name: 'Mock Test Strategy', platform: `Frequency: ${quizData?.q9_school || 'Weekly'}`, duration: 'Ongoing', level: 'Exam Prep', url: '#' },
          { name: 'Time Management', platform: `${quizData?.q8_school || '5-6'} Hours Rule`, duration: 'Routine', level: 'Beginner', url: '#' },
        ]
      : [
          { name: `${techLanguage} Development`, platform: 'Udemy / Coursera', duration: '8 weeks', level: 'Intermediate', url: '#' },
          { name: 'System Design', platform: 'Educative', duration: '4 weeks', level: 'Advanced', url: '#' },
          { name: 'Version Control (Git)', platform: 'GitHub', duration: '1 week', level: 'Beginner', url: '#' },
        ],
    courses: isSchool
      ? [
          { title: `${quizData?.q3_school === 'mains_adv' ? 'JEE Advanced' : 'JEE Mains'} Crash Course`, platform: 'Allen / PW', rating: 4.9, price: '₹15,000', image: '/placeholder.svg' },
          { title: `${weakSubject} Masterclass (Class ${quizData?.q2_school || '11'})`, platform: 'Unacademy', rating: 4.8, price: '₹4,999', image: '/placeholder.svg' },
        ]
      : [
          { title: `Advanced ${collegeField} Engineering`, platform: 'Udemy', rating: 4.8, price: '₹499', image: '/placeholder.svg' },
          { title: `Data Structures in ${techLanguage}`, platform: 'Coursera', rating: 4.7, price: 'Free Audit', image: '/placeholder.svg' },
        ],
    colleges: isSchool
      ? [
          { name: 'IIT Bombay', location: 'Mumbai', ranking: '#1', cutoff: 'JEE Rank < 100', type: 'Government' },
          { name: 'NIT Trichy', location: 'Tamil Nadu', ranking: '#1 NIT', cutoff: 'JEE Rank < 3000', type: 'Government' },
        ]
      : [
          { name: 'IIM Ahmedabad (MBA)', location: 'Gujarat', ranking: '#1', cutoff: 'CAT 99.5+', type: 'Government' },
          { name: 'Stanford MS CS', location: 'USA', ranking: 'Global #1', cutoff: 'GRE 330+', type: 'Private' },
        ],
    jobs: isSchool
      ? []
      : [
          { title: `Junior ${collegeField} Engineer`, company: 'Google', location: 'Bangalore', type: 'Full-time', posted: '2 days ago' },
          { title: `${techLanguage} Developer Intern`, company: 'Amazon', location: 'Hyderabad', type: 'Internship', posted: '1 week ago' },
        ],
    insights: [
      { title: isSchool ? 'NTA Exam Calendar 2026 Released' : 'Tech Hiring Trends Q1 2026', source: 'Official', date: 'Just now', type: 'News' },
      { title: isSchool ? 'Top NITs cutoff lowered?' : `Why ${collegeField} jobs are growing`, source: 'Analysis', date: '2 days ago', type: 'Article' },
    ],
    interview: isSchool
      ? [
          { topic: `${weakSubject} Mechanics / Core`, questions: 150, difficulty: 'Hard', progress: 45 },
          { topic: 'Organic Chemistry', questions: 200, difficulty: 'Medium', progress: 20 },
        ]
      : [
          { topic: 'Data Structures & Algorithms', questions: 350, difficulty: 'Hard', progress: 65 },
          { topic: 'System Design Patterns', questions: 50, difficulty: 'Medium', progress: 30 },
        ],
  };
};

export default function Dashboard() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [quizData, setQuizData] = useState<any>(null);

  useEffect(() => {
    let qData = profile?.quiz_data;
    if (!qData) {
      try {
        const stored = localStorage.getItem('quizAnswers');
        if (stored) qData = JSON.parse(stored);
      } catch (e) {}
    }
    setQuizData(qData);
  }, [profile]);

  const data = getPersonalizedData(quizData);
  const isSchool = quizData?.q1_level === 'school';

  return (
    <div className="p-6 max-w-7xl mx-auto pb-24 h-full overflow-auto custom-scrollbar">
      <PageHeader 
        title="Your Career Dashboard" 
        subtitle="AI-powered recommendations based on your quiz profile"
        backTo="/"
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted/50 p-1 flex-wrap h-auto gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="mentors"><Users className="w-4 h-4 mr-1.5" /> Mentors</TabsTrigger>
          <TabsTrigger value="skills"><Lightbulb className="w-4 h-4 mr-1.5" /> Skills</TabsTrigger>
          <TabsTrigger value="courses"><BookOpen className="w-4 h-4 mr-1.5" /> Courses</TabsTrigger>
          {isSchool && <TabsTrigger value="colleges"><GraduationCap className="w-4 h-4 mr-1.5" /> Colleges</TabsTrigger>}
          {!isSchool && <TabsTrigger value="jobs"><Briefcase className="w-4 h-4 mr-1.5" /> Jobs</TabsTrigger>}
          <TabsTrigger value="insights"><TrendingUp className="w-4 h-4 mr-1.5" /> Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-purple transition-all" onClick={() => setActiveTab('mentors')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div><p className="text-2xl font-display font-bold">8</p><p className="text-sm text-muted-foreground">Mentors Online</p></div>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-emerald transition-all" onClick={() => setActiveTab('skills')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-secondary" />
                </div>
                <div><p className="text-2xl font-display font-bold">{data.skills.length}</p><p className="text-sm text-muted-foreground">Focus Areas</p></div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-purple transition-all" onClick={() => setActiveTab('courses')}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div><p className="text-2xl font-display font-bold">{data.courses.length}</p><p className="text-sm text-muted-foreground">Top Courses</p></div>
              </CardContent>
            </Card>

            {isSchool ? (
              <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-emerald transition-all" onClick={() => setActiveTab('colleges')}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-secondary" />
                  </div>
                  <div><p className="text-2xl font-display font-bold">{data.colleges.length}</p><p className="text-sm text-muted-foreground">Target Colleges</p></div>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card border-border/30 cursor-pointer hover:neon-glow-emerald transition-all" onClick={() => setActiveTab('jobs')}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-secondary" />
                  </div>
                  <div><p className="text-2xl font-display font-bold">{data.jobs.length}</p><p className="text-sm text-muted-foreground">Job Matches</p></div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass-card border-border/30">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" /> Roadmap Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Current Milestone</span>
                  <Badge variant="secondary">{isSchool ? 'JEE Preparation' : 'Tech Stack Mastery'}</Badge>
                </div>
                <div className="space-y-2">
                  {[isSchool ? 'Class 11 Fundamentals' : 'CS Foundations', isSchool ? 'Mock Tests' : 'Build Projects', isSchool ? 'JEE Mains Exam' : 'Landing Internship'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs", i === 0 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground")}>
                        {i === 0 ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className={i === 0 ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                    </div>
                  ))}
                </div>
                <Link to="/roadmap"><Button className="w-full" variant="outline">View Full 3D Roadmap <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/30">
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" /> AI Coach Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Based on your {isSchool ? 'JEE goals' : 'Engineering tech stack'}, I recommend:
                </p>
                <ul className="space-y-2 text-sm">
                  {data.skills.map(s => (
                    <li key={s.name} className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Dedicate 2 hours to <b>{s.name}</b> on {s.platform}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/coach"><Button className="w-full btn-gradient">Chat with The Oracle <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Existing Mentors tab linked to Mentors page */}
        <TabsContent value="mentors">
          <Card className="glass-card border-border/30 p-6 text-center">
             <h3 className="font-display text-lg mb-2">Find an Expert Mentor</h3>
             <p className="text-muted-foreground text-sm mb-4">Connect with IITians, AIIMS Doctors, and FAANG Engineers for 1-on-1 guidance.</p>
             <Link to="/mentors"><Button>Browse Mentor Directory <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
          </Card>
        </TabsContent>

        {/* Other Tabs */}
        {['skills', 'courses', 'colleges', 'jobs', 'insights'].map(tab => (
          <TabsContent key={tab} value={tab}>
             <div className="grid gap-4 md:grid-cols-2">
               {(data as any)[tab]?.map((item: any, i: number) => (
                 <Card key={i} className="glass-card border-border/30">
                   <CardContent className="p-4">
                     <h4 className="font-semibold">{item.name || item.title || item.topic}</h4>
                     <p className="text-sm text-muted-foreground">{item.platform || item.location || item.source}</p>
                   </CardContent>
                 </Card>
               ))}
             </div>
             {tab === 'skills' || tab === 'jobs' ? (
                <div className="mt-8">
                  <h3 className="font-display font-semibold mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Prep Track</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                  {data.interview.map((topic) => (
                    <div key={topic.topic} className="p-4 rounded-lg bg-muted/30 border border-border/30">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium text-sm">{topic.topic}</h5>
                        <Badge variant="outline" className="text-xs">{topic.difficulty}</Badge>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-4">
                        <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${topic.progress}%` }} />
                      </div>
                    </div>
                  ))}
                  </div>
                </div>
             ) : null}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
