import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/PageHeader';
import { Star, Crown, Calendar, Clock, CreditCard, Sparkles, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mentor } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

const AVATAR_COLORS = [
  'from-pink-500 to-rose-500',
  'from-violet-500 to-fuchsia-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
];

export default function Mentors() {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPremium, setFilterPremium] = useState<'all' | 'free' | 'premium'>('all');
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    async function fetchMentors() {
      try {
        const { data, error } = await supabase.from('mentors').select('*');
        if (error) console.error('Error fetching mentors:', error);
        if (data && data.length > 0) {
          const sanitized = data.map(m => ({
              ...m,
              name: m.name || 'Expert Mentor',
              expertise: Array.isArray(m.expertise) ? m.expertise : (typeof m.expertise === 'string' ? JSON.parse(m.expertise || '[]') : []),
              bio: m.bio || 'Experienced engineering professional.',
              hourly_rate: m.hourly_rate || 500,
              rating: m.rating || 4.5,
              total_sessions: m.total_sessions || 0,
          }));
          setMentors(sanitized as Mentor[]);
        }
      } catch (e) {
        console.error('Failed to fetch/parse mentors', e);
      }
    }
    fetchMentors();
  }, []);

  const filteredMentors = mentors.filter(mentor => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      mentor.name.toLowerCase().includes(q) ||
      mentor.expertise.some(e => e.toLowerCase().includes(q)) ||
      (mentor.bio?.toLowerCase().includes(q) ?? false);
    const matchesFilter =
      filterPremium === 'all' ||
      (filterPremium === 'premium' && mentor.is_premium) ||
      (filterPremium === 'free' && !mentor.is_premium);
    return matchesSearch && matchesFilter;
  });

  const handleBook = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setSelectedTime(null);
    if (mentor.is_premium) {
      setShowPaywall(true);
    } else {
      setShowBooking(true);
    }
  };

  const confirmBooking = async () => {
    if (!selectedMentor || !selectedTime) return;
    setIsBooking(true);
    
    try {
      if (user) {
        // Just storing 'YYYY-MM-DD HH:mm:ss' or a timestamp mapping
        const scheduledDate = new Date();
        scheduledDate.setDate(scheduledDate.getDate() + 1); // Tomorrow
        
        await supabase.from('mentor_bookings').insert({
          user_id: user.id,
          mentor_id: selectedMentor.id,
          status: 'pending',
          scheduled_at: scheduledDate.toISOString(),
          payment_status: 'pending'
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsBooking(false);
      setShowBooking(false);
      // Ideally show a success toast here
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <PageHeader
        title="Expert Mentors"
        subtitle="Connect with IITians, doctors, and industry experts for personalized guidance."
        backTo="/"
      />

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or expertise, e.g. JEE, NEET..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 bg-input/50 border-border/50 focus:border-primary"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'free', 'premium'] as const).map(f => (
            <Button
              key={f}
              variant={filterPremium === f ? 'default' : 'outline'}
              size="sm"
              className={cn(
                'capitalize border-border/50',
                filterPremium === f && 'btn-gradient text-primary-foreground'
              )}
              onClick={() => setFilterPremium(f)}
            >
              {f === 'all' ? 'All' : f === 'premium' ? '👑 Premium' : '✅ Free'}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Expert Mentors', value: `${mentors.length}+` },
          { label: 'Sessions Completed', value: '2,000+' },
          { label: 'Avg Rating', value: '4.9 ★' },
        ].map(stat => (
          <div
            key={stat.label}
            className="glass-card border border-border/30 rounded-xl p-3 text-center"
          >
            <div className="text-xl font-display font-bold text-gradient-purple">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Mentor Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor, idx) => (
          <Card key={mentor.id} className="glass-card-hover border-border/30 overflow-hidden group">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <Avatar className="w-14 h-14 border-2 border-primary/30">
                    <AvatarFallback
                      className={cn(
                        'bg-gradient-to-br text-white font-bold text-lg',
                        AVATAR_COLORS[idx % AVATAR_COLORS.length]
                      )}
                    >
                      {mentor.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  {mentor.is_online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-semibold truncate">{mentor.name}</h3>
                    {mentor.is_premium && (
                      <Crown className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium text-foreground">{mentor.rating}</span>
                    <span>•</span>
                    <span>{mentor.total_sessions} sessions</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs mt-0.5">
                    <div
                      className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        mentor.is_online ? 'bg-emerald-500' : 'bg-muted-foreground'
                      )}
                    />
                    <span className="text-muted-foreground">
                      {mentor.is_online ? 'Available now' : 'Offline'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {mentor.expertise.slice(0, 3).map(exp => (
                  <Badge key={exp} variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
                    {exp}
                  </Badge>
                ))}
              </div>

              <p className="text-sm text-muted-foreground mt-3 line-clamp-2 leading-relaxed">
                {mentor.bio}
              </p>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30">
                <div className="text-sm">
                  <span className="text-xl font-display font-bold text-gradient-emerald">
                    ₹{mentor.hourly_rate.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">/hr</span>
                </div>
                <Button
                  size="sm"
                  className={cn(
                    mentor.is_premium
                      ? 'btn-gradient text-primary-foreground'
                      : 'bg-secondary/90 hover:bg-secondary text-secondary-foreground'
                  )}
                  onClick={() => handleBook(mentor)}
                >
                  <Calendar className="w-3 h-3 mr-1.5" />
                  Book Session
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">No mentors found for "{searchQuery}"</p>
          <Button variant="ghost" className="mt-3" onClick={() => setSearchQuery('')}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Booking Dialog */}
      <Dialog open={showBooking} onOpenChange={setShowBooking}>
        <DialogContent className="glass-card border-border/30">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Book Session with {selectedMentor?.name}
            </DialogTitle>
            <DialogDescription>
              Select a time slot for your 60-minute mentorship session
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <p className="text-sm font-medium mb-2 text-muted-foreground">Available Today</p>
              <div className="grid grid-cols-2 gap-2">
                {['10:00 AM', '12:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'].map(
                  time => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'default' : 'outline'}
                      className={cn(
                        'border-border/50',
                        selectedTime === time && 'btn-gradient text-primary-foreground'
                      )}
                      onClick={() => setSelectedTime(time)}
                    >
                      <Clock className="w-3 h-3 mr-2" />
                      {time}
                    </Button>
                  )
                )}
              </div>
            </div>
            {selectedMentor && (
              <div className="p-3 rounded-lg bg-muted/30 border border-border/30 text-sm">
                <div className="flex justify-between mb-1">
                  <span className="text-muted-foreground">Session Fee (60 min)</span>
                  <span className="font-medium">₹{selectedMentor.hourly_rate.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Platform Fee</span>
                  <span>₹0 (Waived)</span>
                </div>
              </div>
            )}
            <Button
              className="w-full btn-gradient h-12 text-base"
              disabled={!selectedTime || isBooking}
              onClick={confirmBooking}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {isBooking ? 'Booking...' : `Confirm Booking ${selectedTime ? `at ${selectedTime}` : ''}`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Paywall Dialog */}
      <Dialog open={showPaywall} onOpenChange={setShowPaywall}>
        <DialogContent className="glass-card border-primary/30">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center gap-2">
              <Crown className="w-5 h-5 text-yellow-500" />
              Upgrade to Pro
            </DialogTitle>
            <DialogDescription>
              Unlock {selectedMentor?.name} and all premium mentors
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2.5 text-sm">
              {[
                'Access to all 50+ premium expert mentors',
                'Priority booking — guaranteed slots',
                'Unlimited AI Oracle coaching sessions',
                'Exclusive study materials & resources',
                'Mock interview with industry experts',
              ].map(f => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-3 h-3 text-primary" />
                  </div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="text-center p-4 rounded-xl bg-primary/10 border border-primary/30">
              <div className="text-3xl font-display font-bold text-gradient-purple mb-1">
                ₹999
                <span className="text-lg text-muted-foreground font-normal">/month</span>
              </div>
              <p className="text-xs text-muted-foreground">Cancel anytime • No hidden charges</p>
            </div>
            <Button
              className="w-full btn-gradient h-12 text-base"
              onClick={() => setShowPaywall(false)}
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Upgrade Now — ₹999/month
            </Button>
            <Button
              variant="ghost"
              className="w-full text-muted-foreground"
              onClick={() => {
                setShowPaywall(false);
                setShowBooking(true);
              }}
            >
              Continue with free mentors
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
