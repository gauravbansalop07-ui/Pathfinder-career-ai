import { Home, MessageSquare, Map, Users, LogOut, Sparkles } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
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

const navItems = [
  { title: 'Home', url: '/', icon: Home },
  { title: 'AI Coach', url: '/coach', icon: MessageSquare },
  { title: 'Roadmap', url: '/roadmap', icon: Map },
  { title: 'Mentors', url: '/mentors', icon: Users },
];

export function AppSidebar() {
  const { profile, signOut, user } = useAuth();
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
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
                Your Career Guide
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
        {user ? (
          <div className={cn(
            'flex items-center gap-3',
            collapsed && 'justify-center'
          )}>
            <Avatar className="w-9 h-9 border-2 border-primary/30">
              <AvatarImage src={profile?.avatar_url || undefined} />
              <AvatarFallback className="bg-primary/20 text-primary text-sm font-medium">
                {getInitials(profile?.full_name)}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {profile?.full_name || 'Student'}
                </p>
                <p className="text-xs text-muted-foreground truncate capitalize">
                  {profile?.subscription_tier || 'Free'} Plan
                </p>
              </div>
            )}
            {!collapsed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={signOut}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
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
