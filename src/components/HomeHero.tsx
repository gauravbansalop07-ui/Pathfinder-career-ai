import { Badge } from '@/components/ui/badge';
import { Sparkles, ClipboardList, Map, Users } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

// ─── Animated Counter ──────────────────────────────────────────────────────

function AnimatedStat({
  target,
  label,
  suffix = '',
  gradient,
}: {
  target: number;
  label: string;
  suffix?: string;
  gradient: string;
}) {
  const { count, ref } = useCountUp(target);
  return (
    <div className="text-center group" ref={ref}>
      <div
        className={`text-3xl md:text-4xl font-display font-bold ${gradient} group-hover:scale-110 transition-transform`}
      >
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export function AnimatedStats() {
  return (
    <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-12">
      <AnimatedStat
        target={50000}
        label="Students Guided"
        suffix="+"
        gradient="text-gradient-purple"
      />
      <AnimatedStat
        target={200}
        label="Expert Mentors"
        suffix="+"
        gradient="text-gradient-emerald"
      />
      <AnimatedStat target={49} label="User Rating" suffix="★" gradient="text-gradient-mixed" />
    </div>
  );
}

// ─── How It Works ───────────────────────────────────────────────────────────

const HOW_IT_WORKS_STEPS = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Take the Career Quiz',
    description:
      'Answer 6 smart questions about your stream, interests, and goals. Takes just 2 minutes.',
    color: 'text-primary',
    bg: 'bg-primary/20',
    glow: 'hover:neon-glow-purple',
  },
  {
    icon: Map,
    step: '02',
    title: 'Get Your 3D Roadmap',
    description:
      'Explore your personalized career galaxy — colleges, exams, and milestones visualized in 3D.',
    color: 'text-secondary',
    bg: 'bg-secondary/20',
    glow: 'hover:neon-glow-emerald',
  },
  {
    icon: Users,
    step: '03',
    title: 'Connect with Mentors',
    description:
      'Book 1:1 sessions with IITians, AIIMS doctors, and industry experts who have been there.',
    color: 'text-primary',
    bg: 'bg-primary/20',
    glow: 'hover:neon-glow-purple',
  },
];

export function HowItWorks() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4 text-secondary border-secondary/30">
          <Sparkles className="w-3 h-3 mr-1" /> Simple &amp; Powerful
        </Badge>
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
          How <span className="text-gradient-emerald">It Works</span>
        </h2>
        <p className="text-muted-foreground text-lg">Three steps to career clarity</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-primary/30 via-secondary/50 to-primary/30" />
        {HOW_IT_WORKS_STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="relative flex flex-col items-center text-center">
              <div
                className={`relative w-20 h-20 rounded-2xl ${s.bg} flex items-center justify-center mb-4 ${s.glow} transition-all group z-10 bg-background border border-border/30`}
              >
                <div
                  className={`absolute -top-3 -right-3 w-7 h-7 rounded-full bg-background border border-border/50 flex items-center justify-center text-xs font-bold font-display ${s.color}`}
                >
                  {s.step}
                </div>
                <Icon className={`w-9 h-9 ${s.color}`} />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
