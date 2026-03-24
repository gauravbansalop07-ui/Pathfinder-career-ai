import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, MessageSquare, Map, Users, LogOut, Sparkles, UserCircle, ClipboardList, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { title: 'Home', url: '/', icon: Home },
  { title: 'Career Quiz', url: '/quiz', icon: ClipboardList },
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'AI Coach', url: '/coach', icon: MessageSquare },
  { title: 'Roadmap', url: '/roadmap', icon: Map },
  { title: 'Mentors', url: '/mentors', icon: Users },
];

export function AppTopbar() {
  const { profile, signOut, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!user;
  const displayName = profile?.full_name;

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow-purple">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg text-gradient-purple leading-tight">
                PathFinder
              </span>
              <span className="text-xs text-muted-foreground leading-tight hidden sm:block">
                AI Career Guide
              </span>
            </div>
          </NavLink>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <NavLink
                key={item.title}
                to={item.url}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive 
                    ? 'bg-primary/10 text-primary neon-glow-purple' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* User Profile & Auth */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3 pl-4 border-l border-border">
                <div className="flex flex-col items-end hidden lg:flex">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate max-w-[120px]">
                      {displayName || 'Explorer'}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground capitalize">
                    {`${profile?.subscription_tier || 'Free'} Plan`}
                  </p>
                </div>
                <Avatar className={cn(
                  "w-9 h-9 border-2",
                  "border-primary/30"
                )}>
                  <AvatarImage src={profile?.avatar_url || undefined} />
                  <AvatarFallback className={cn(
                    "text-sm font-medium",
                    "bg-primary/20 text-primary"
                  )}>
                    {getInitials(displayName)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <NavLink to="/auth">
                <Button variant="outline" size="sm" className="hidden sm:flex">Sign In</Button>
              </NavLink>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md pb-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col p-4 gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.url;
              return (
                <NavLink
                  key={item.title}
                  to={item.url}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                    isActive 
                      ? 'bg-primary/10 text-primary neon-glow-purple' 
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="px-4 pt-4 border-t border-border">
            {isAuthenticated ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className={cn(
                    "w-10 h-10 border-2",
                    "border-primary/30"
                  )}>
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className={cn(
                      "text-sm font-medium",
                      "bg-primary/20 text-primary"
                    )}>
                      {getInitials(displayName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {displayName || 'Explorer'}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground capitalize">
                      {`${profile?.subscription_tier || 'Free'} Plan`}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <NavLink to="/auth" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full btn-gradient">Sign In</Button>
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
