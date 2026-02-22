import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useUIStore, useAuthStore } from '@/store';
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  BarChart3,
  BookOpen,
  AlertTriangle,
  Calendar,
  ClipboardList,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Award,
  TrendingUp,
  Upload,
  History,
  Bell,
  MessageSquare,
  Shield,
  UserCircle,
  MessageCircle,
  FlaskConical,
  Building2
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  roles?: string[];
}

const mainNavItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Analytics', href: '/analytics', icon: TrendingUp },
  { title: 'Criteria Data Entry', href: '/criteria', icon: FileText },
  { title: 'Document Vault', href: '/documents', icon: FolderOpen, badge: 5 },
  { title: 'Score Simulator', href: '/score-simulator', icon: BarChart3 },
  { title: 'SSR Generation', href: '/ssr', icon: BookOpen },
  { title: 'DVV Response', href: '/dvv', icon: AlertTriangle, badge: 2 },
  { title: 'AQAR Generator', href: '/aqar', icon: Calendar },
  { title: 'Peer Team Prep', href: '/peer-prep', icon: GraduationCap },
  { title: 'Tasks', href: '/tasks', icon: ClipboardList, badge: 4 },
  { title: 'Review & Collaboration', href: '/review', icon: MessageSquare, badge: 3 },
  { title: 'Notifications', href: '/notifications', icon: Bell, badge: 6 },
];

const qualityNavItems: NavItem[] = [
  { title: 'IQAC Management', href: '/iqac', icon: Shield, roles: ['principal', 'iqac_coordinator', 'hod'] },
  { title: 'Faculty Profiles', href: '/faculty', icon: UserCircle },
  { title: 'Feedback System', href: '/feedback', icon: MessageCircle },
  { title: 'Research Tracker', href: '/research', icon: FlaskConical },
  { title: 'Infrastructure', href: '/infrastructure', icon: Building2 },
];

const adminNavItems: NavItem[] = [
  { title: 'User Management', href: '/users', icon: Users, roles: ['principal', 'iqac_coordinator'] },
  { title: 'Bulk Operations', href: '/bulk-operations', icon: Upload, roles: ['principal', 'iqac_coordinator', 'cas_admin'] },
  { title: 'Audit Trail', href: '/audit-trail', icon: History, roles: ['principal', 'iqac_coordinator'] },
  { title: 'Settings', href: '/settings', icon: Settings, roles: ['principal', 'iqac_coordinator', 'cas_admin'] },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const { user } = useAuthStore();

  const filterByRole = (items: NavItem[]) => {
    if (!user) return [];
    return items.filter(item => 
      !item.roles || item.roles.includes(user.role)
    );
  };

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-card border-r transition-all duration-300 ease-in-out',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b">
        {sidebarOpen ? (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Award className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm leading-tight">Darpan</span>
              <span className="text-xs text-muted-foreground">AI</span>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center mx-auto">
            <Award className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn('h-8 w-8', !sidebarOpen && 'hidden')}
          onClick={toggleSidebar}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      {/* Toggle button when collapsed */}
      {!sidebarOpen && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute -right-3 top-16 h-6 w-6 rounded-full bg-primary text-primary-foreground shadow-md"
          onClick={toggleSidebar}
        >
          <ChevronRight className="h-3 w-3" />
        </Button>
      )}

      {/* Navigation */}
      <ScrollArea className="h-[calc(100vh-4rem)]">
        <div className="p-3 space-y-6">
          {/* Main Navigation */}
          <nav className="space-y-1">
            {sidebarOpen && (
              <p className="text-xs font-medium text-muted-foreground px-3 mb-2">
                Main Menu
              </p>
            )}
            {filterByRole(mainNavItems).map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                    !sidebarOpen && 'justify-center px-2'
                  )
                }
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="flex-1">{item.title}</span>
                    {item.badge && (
                      <span className="bg-primary-foreground/20 text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {!sidebarOpen && item.badge && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Quality & Compliance Navigation */}
          <nav className="space-y-1">
            {sidebarOpen && (
              <p className="text-xs font-medium text-muted-foreground px-3 mb-2">
                Quality & Compliance
              </p>
            )}
            {filterByRole(qualityNavItems).map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                    !sidebarOpen && 'justify-center px-2'
                  )
                }
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.title}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Admin Navigation */}
          {filterByRole(adminNavItems).length > 0 && (
            <nav className="space-y-1">
              {sidebarOpen && (
                <p className="text-xs font-medium text-muted-foreground px-3 mb-2">
                  Administration
                </p>
              )}
              {filterByRole(adminNavItems).map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                      !sidebarOpen && 'justify-center px-2'
                    )
                  }
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {sidebarOpen && <span>{item.title}</span>}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}
