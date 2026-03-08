import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useRBAC, useOnboardingStore, useAuthStore } from '@/store';
import { 
  FileText, 
  FolderOpen, 
  BarChart3, 
  BookOpen, 
  Calendar, 
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  Target,
  Zap,
  Users,
  Upload,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  path: string;
  color: string;
  badge?: string;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  requiredPermission?: string;
  priority: 'high' | 'medium' | 'low';
  what: string;
  why: string;
  deadline: string;
}

export function QuickActionGuide() {
  const navigate = useNavigate();
  const rbac = useRBAC();
  const { user } = useAuthStore();
  const { completedSteps } = useOnboardingStore();

  const quickActions: QuickAction[] = [
    {
      id: 'upload_docs',
      title: 'Upload Documents',
      description: 'Add supporting evidence for metrics',
      icon: Upload,
      path: '/documents',
      color: 'blue',
      badge: '5 pending',
      badgeVariant: 'secondary',
      priority: 'high',
      what: 'Upload PDFs, images, and documents as evidence for NAAC metrics.',
      why: 'Complete documentation is mandatory for SSR submission.',
      deadline: 'Before SSR generation',
    },
    {
      id: 'fill_criteria',
      title: 'Fill Criteria Data',
      description: 'Enter quantitative metrics',
      icon: BarChart3,
      path: '/criteria',
      color: 'green',
      priority: 'high',
      what: 'Enter data for all 7 NAAC criteria covering 117 metrics.',
      why: 'Your CGPA score depends on accurate data entry across all criteria.',
      deadline: 'Ongoing - update quarterly',
    },
    {
      id: 'generate_ssr',
      title: 'Generate SSR',
      description: 'Create Self Study Report',
      icon: BookOpen,
      path: '/ssr',
      color: 'purple',
      requiredPermission: 'generate_ssr',
      badge: 'Ready',
      badgeVariant: 'default',
      priority: 'high',
      what: 'Generate the comprehensive SSR PDF for NAAC submission.',
      why: 'SSR is your official accreditation document.',
      deadline: 'Check dashboard for submission window',
    },
    {
      id: 'generate_aqar',
      title: 'Annual AQAR',
      description: 'Quality Assurance Report',
      icon: Calendar,
      path: '/aqar',
      color: 'amber',
      requiredPermission: 'generate_aqar',
      badge: 'Due Soon',
      badgeVariant: 'destructive',
      priority: 'medium',
      what: 'Generate Annual Quality Assurance Report for 2023-24.',
      why: 'Annual submission is mandatory for Cycle 2 onwards.',
      deadline: 'Submit by June 30',
    },
    {
      id: 'view_score',
      title: 'Score Simulator',
      description: 'Check projected CGPA',
      icon: Target,
      path: '/score-simulator',
      color: 'indigo',
      priority: 'medium',
      what: 'Simulate your projected CGPA and explore improvement scenarios.',
      why: 'Track progress and identify areas for improvement.',
      deadline: 'Review monthly',
    },
    {
      id: 'dvv_response',
      title: 'DVV Response',
      description: 'Handle NAAC deviations',
      icon: AlertTriangle,
      path: '/dvv',
      color: 'red',
      badge: '2 pending',
      badgeVariant: 'destructive',
      priority: 'high',
      what: 'Respond to Data Validation & Verification queries from NAAC.',
      why: 'Timely response prevents grade reduction.',
      deadline: 'Within 7 days of receiving',
    },
  ];

  // Filter actions based on permissions
  const filteredActions = quickActions.filter(action => {
    if (!action.requiredPermission) return true;
    return rbac.hasPermission(action.requiredPermission);
  });

  // Sort by priority
  const sortedActions = filteredActions.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      blue: { 
        bg: 'bg-blue-50', 
        text: 'text-blue-600', 
        border: 'border-blue-200',
        hover: 'hover:border-blue-300 hover:bg-blue-100'
      },
      green: { 
        bg: 'bg-green-50', 
        text: 'text-green-600', 
        border: 'border-green-200',
        hover: 'hover:border-green-300 hover:bg-green-100'
      },
      purple: { 
        bg: 'bg-purple-50', 
        text: 'text-purple-600', 
        border: 'border-purple-200',
        hover: 'hover:border-purple-300 hover:bg-purple-100'
      },
      amber: { 
        bg: 'bg-amber-50', 
        text: 'text-amber-600', 
        border: 'border-amber-200',
        hover: 'hover:border-amber-300 hover:bg-amber-100'
      },
      indigo: { 
        bg: 'bg-indigo-50', 
        text: 'text-indigo-600', 
        border: 'border-indigo-200',
        hover: 'hover:border-indigo-300 hover:bg-indigo-100'
      },
      red: { 
        bg: 'bg-red-50', 
        text: 'text-red-600', 
        border: 'border-red-200',
        hover: 'hover:border-red-300 hover:bg-red-100'
      },
    };
    return colors[color] || colors.blue;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {sortedActions.map((action) => {
            const Icon = action.icon;
            const colors = getColorClasses(action.color);
            const isCompleted = completedSteps.includes(action.id);

            return (
              <div
                key={action.id}
                className={cn(
                  "group relative p-4 rounded-lg border-2 transition-all cursor-pointer",
                  colors.border,
                  colors.hover,
                  isCompleted && "opacity-60 bg-muted"
                )}
                onClick={() => navigate(action.path)}
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                    colors.bg
                  )}>
                    <Icon className={cn("h-6 w-6", colors.text)} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={cn("font-semibold", isCompleted && "line-through")}>
                        {action.title}
                      </h4>
                      {action.badge && (
                        <Badge variant={action.badgeVariant} className="text-xs">
                          {action.badge}
                        </Badge>
                      )}
                      {isCompleted && (
                        <Badge variant="outline" className="text-xs text-green-600">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Done
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {action.description}
                    </p>
                    
                    {/* What/Why/Deadline */}
                    <div className="mt-3 space-y-1.5 text-xs">
                      <p className="text-blue-600 flex items-start gap-1">
                        <Target className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span><span className="font-medium">What:</span> {action.what}</span>
                      </p>
                      <p className="text-green-600 flex items-start gap-1">
                        <CheckCircle2 className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span><span className="font-medium">Why:</span> {action.why}</span>
                      </p>
                      <p className="text-amber-600 flex items-start gap-1">
                        <Clock className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span><span className="font-medium">Deadline:</span> {action.deadline}</span>
                      </p>
                    </div>
                  </div>
                  
                  <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Role-based quick stats for the dashboard
 */
export function RoleBasedStats() {
  const { user } = useAuthStore();
  const rbac = useRBAC();

  if (!user) return null;

  const stats = {
    principal: [
      { label: 'Overall Progress', value: '78%', icon: Target, color: 'blue' },
      { label: 'Pending Approvals', value: '5', icon: FileText, color: 'amber' },
      { label: 'Team Members', value: '24', icon: Users, color: 'green' },
    ],
    iqac_coordinator: [
      { label: 'Criteria Filled', value: '5/7', icon: BarChart3, color: 'blue' },
      { label: 'Pending Reviews', value: '12', icon: FileText, color: 'amber' },
      { label: 'Tasks Assigned', value: '8', icon: Zap, color: 'purple' },
    ],
    hod: [
      { label: 'Department Metrics', value: '18/25', icon: BarChart3, color: 'blue' },
      { label: 'Faculty Tasks', value: '6', icon: Users, color: 'green' },
      { label: 'Documents Uploaded', value: '12', icon: FolderOpen, color: 'purple' },
    ],
    faculty: [
      { label: 'My Tasks', value: '3', icon: Zap, color: 'blue' },
      { label: 'Documents', value: '8', icon: FolderOpen, color: 'green' },
      { label: 'Criteria', value: 'C2', icon: Target, color: 'purple' },
    ],
    accountant: [
      { label: 'Financial Data', value: '85%', icon: BarChart3, color: 'blue' },
      { label: 'Pending Uploads', value: '2', icon: Upload, color: 'amber' },
      { label: 'Reports Ready', value: '4', icon: FileText, color: 'green' },
    ],
    cas_admin: [
      { label: 'Institutions', value: '12', icon: Award, color: 'blue' },
      { label: 'Support Tickets', value: '5', icon: AlertTriangle, color: 'amber' },
      { label: 'Active Users', value: '156', icon: Users, color: 'green' },
    ],
  };

  const userStats = stats[user.role] || stats.faculty;

  return (
    <div className="grid grid-cols-3 gap-4">
      {userStats.map((stat, index) => {
        const Icon = stat.icon;
        const colors: Record<string, string> = {
          blue: 'bg-blue-50 text-blue-600',
          green: 'bg-green-50 text-green-600',
          amber: 'bg-amber-50 text-amber-600',
          purple: 'bg-purple-50 text-purple-600',
        };

        return (
          <Card key={index} className="p-4">
            <div className="flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", colors[stat.color])}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
