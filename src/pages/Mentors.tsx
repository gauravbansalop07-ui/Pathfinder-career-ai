import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Crown, Calendar, Clock, CreditCard, Sparkles } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { Mentor } from '@/types';

export default function Mentors() {
  const { profile } = useAuth();
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const { data: mentors = [], isLoading } = useQuery({
    queryKey: ['mentors'],
    queryFn: async () => {
      const { data, error } = await supabase.from('mentors').select('*').order('rating', { ascending: false });
      if (error) throw error;
      return data as Mentor[];
    },
  });

  const handleBook = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    if (mentor.is_premium && profile?.subscription_tier !== 'pro') {
      setShowPaywall(true);
    } else {
      setShowBooking(true);
    }
  };

  if (isLoading) {
    return <div className="h-full flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Expert <span className="text-gradient-purple">Mentors</span></h1>
        <p className="text-muted-foreground">Connect with IITians, doctors, and industry experts for personalized guidance.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor) => (
          <Card key={mentor.id} className="glass-card-hover border-border/30 overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar className="w-14 h-14 border-2 border-primary/30">
                    <AvatarImage src={mentor.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary/20 text-primary font-medium">{mentor.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  {mentor.is_online && <div className="absolute -bottom-1 -right-1 status-online" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold truncate">{mentor.name}</h3>
                    {mentor.is_premium && <Crown className="w-4 h-4 text-yellow-500 flex-shrink-0" />}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span>{mentor.rating}</span>
                    <span>•</span>
                    <span>{mentor.total_sessions} sessions</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {mentor.expertise?.slice(0, 3).map((exp) => (
                  <Badge key={exp} variant="secondary" className="text-xs bg-muted/50">{exp}</Badge>
                ))}
              </div>

              <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{mentor.bio}</p>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30">
                <div className="text-sm"><span className="text-xl font-display font-bold text-gradient-emerald">₹{mentor.hourly_rate}</span>/hr</div>
                <Button size="sm" className={cn(mentor.is_premium ? 'btn-gradient' : 'bg-secondary hover:bg-secondary/90')} onClick={() => handleBook(mentor)}>
                  <Calendar className="w-3 h-3 mr-1.5" /> Book
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Booking Dialog */}
      <Dialog open={showBooking} onOpenChange={setShowBooking}>
        <DialogContent className="glass-card border-border/30">
          <DialogHeader>
            <DialogTitle className="font-display">Book Session with {selectedMentor?.name}</DialogTitle>
            <DialogDescription>Select a time slot for your mentorship session</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {['10:00 AM', '2:00 PM', '4:00 PM', '6:00 PM'].map((time) => (
                <Button key={time} variant="outline" className="border-border/50"><Clock className="w-3 h-3 mr-2" />{time}</Button>
              ))}
            </div>
            <Button className="w-full btn-gradient">Confirm Booking</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Paywall Dialog */}
      <Dialog open={showPaywall} onOpenChange={setShowPaywall}>
        <DialogContent className="glass-card border-primary/30">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center gap-2"><Crown className="w-5 h-5 text-yellow-500" /> Upgrade to Pro</DialogTitle>
            <DialogDescription>Unlock premium mentors and exclusive features</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2 text-sm">
              {['Access to all premium mentors', 'Priority booking', 'Unlimited AI coaching', 'Exclusive resources'].map((f) => (
                <div key={f} className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" />{f}</div>
              ))}
            </div>
            <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/30">
              <div className="text-3xl font-display font-bold text-gradient-purple">₹999<span className="text-lg text-muted-foreground">/month</span></div>
            </div>
            <Button className="w-full btn-gradient"><CreditCard className="w-4 h-4 mr-2" /> Upgrade Now</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
