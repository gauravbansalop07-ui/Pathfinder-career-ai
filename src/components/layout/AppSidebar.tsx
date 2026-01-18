import { Home, MessageSquare, Map, Users, LogOut, Sparkles, UserCircle, ClipboardList, LayoutDashboard } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useGuestMode } from '@/hooks/useGuestMode';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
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

export function AppSidebar() {
  const { profile, signOut, user } = useAuth();
  const { isGuestMode, guestProfile, exitGuestMode } = useGuestMode();
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const isAuthenticated = user || isGuestMode;
  const displayName = user ? profile?.full_name : guestProfile?.full_name;
  const isGuest = isGuestMode && !user;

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
    if (isGuest) {
      exitGuestMode();
    } else {
      signOut();
    }
  };

  return (
    <Sidebar
      className={cn(
        'border-r border-sidebar-border bg-sidebar transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
      collapsible="icon"
    >
      {/* Logo Header */}
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow-purple">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg text-gradient-purple">
                PathFinder
              </span>
              <span className="text-xs text-muted-foreground">
                AI Career Guide
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        'w-full transition-all duration-200',
                        isActive && 'bg-sidebar-accent text-sidebar-primary neon-glow-purple'
                      )}
                    >
                      <NavLink
                        to={item.url}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-lg',
                          'hover:bg-sidebar-accent/50',
                          isActive && 'font-medium'
                        )}
                      >
                        <item.icon className={cn(
                          'w-5 h-5 flex-shrink-0',
                          isActive ? 'text-sidebar-primary' : 'text-sidebar-foreground'
                        )} />
                        {!collapsed && (
                          <span className={cn(
                            'truncate',
                            isActive ? 'text-sidebar-primary' : 'text-sidebar-foreground'
                          )}>
                            {item.title}
                          </span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* User Profile Footer */}
      <SidebarFooter className="p-3 border-t border-sidebar-border">
        {isAuthenticated ? (
          <div className={cn(
            'flex items-center gap-3',
            collapsed && 'justify-center'
          )}>
            <Avatar className={cn(
              "w-9 h-9 border-2",
              isGuest ? "border-secondary/50" : "border-primary/30"
            )}>
              <AvatarImage src={profile?.avatar_url || undefined} />
              <AvatarFallback className={cn(
                "text-sm font-medium",
                isGuest ? "bg-secondary/20 text-secondary" : "bg-primary/20 text-primary"
              )}>
                {isGuest ? <UserCircle className="w-5 h-5" /> : getInitials(displayName)}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-sidebar-foreground truncate">
                    {displayName || 'Explorer'}
                  </p>
                  {isGuest && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-secondary/20 text-secondary">
                      DEMO
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate capitalize">
                  {isGuest ? 'Guest Mode' : `${profile?.subscription_tier || 'Free'} Plan`}
                </p>
              </div>
            )}
            {!collapsed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSignOut}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                title={isGuest ? 'Exit Demo' : 'Sign Out'}
              >
                <LogOut className="w-4 h-4" />
              </Button>
            )}
          </div>
        ) : (
          <NavLink to="/auth">
            <Button variant="outline" className={cn('w-full', collapsed && 'px-2')}>
              {collapsed ? <LogOut className="w-4 h-4" /> : 'Sign In'}
            </Button>
          </NavLink>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
