import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useNotificationStore } from '@/store';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  Trash2,
  Settings,
  Mail,
  MessageSquare,
  Smartphone,
  Clock,
  ArrowRight,
  Filter,
  MoreHorizontal,
  FileText,
  AlertCircle,
  CheckCheck,
  X
} from 'lucide-react';

type NotificationCategory = 'all' | 'tasks' | 'documents' | 'system' | 'mentions';
type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: NotificationCategory;
  priority: NotificationPriority;
  read: boolean;
  timestamp: string;
  actionUrl?: string;
  actionLabel?: string;
  sender?: {
    name: string;
    avatar?: string;
  };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Task Due Tomorrow',
    message: 'Complete metric data entry for Criterion 3.2.1 is due tomorrow.',
    type: 'warning',
    category: 'tasks',
    priority: 'high',
    read: false,
    timestamp: '2024-02-22T14:30:00Z',
    actionUrl: '/tasks',
    actionLabel: 'View Task',
    sender: { name: 'System' }
  },
  {
    id: '2',
    title: 'Document Approved',
    message: 'Dr. Rajesh Kumar approved your uploaded document "Faculty_List_2024.pdf".',
    type: 'success',
    category: 'documents',
    priority: 'medium',
    read: false,
    timestamp: '2024-02-22T13:15:00Z',
    actionUrl: '/documents',
    actionLabel: 'View Document',
    sender: { name: 'Dr. Rajesh Kumar' }
  },
  {
    id: '3',
    title: 'AI Narrative Generated',
    message: 'The AI has generated a draft narrative for Metric 2.4.2. Review and approve.',
    type: 'info',
    category: 'system',
    priority: 'medium',
    read: true,
    timestamp: '2024-02-22T11:30:00Z',
    actionUrl: '/criteria',
    actionLabel: 'Review',
    sender: { name: 'AccredAI' }
  },
  {
    id: '4',
    title: 'DVV Response Required',
    message: 'NAAC has raised a deviation for Metric 4.1.1. Response due in 3 days.',
    type: 'error',
    category: 'tasks',
    priority: 'urgent',
    read: false,
    timestamp: '2024-02-22T10:00:00Z',
    actionUrl: '/dvv',
    actionLabel: 'Respond Now',
    sender: { name: 'NAAC' }
  },
  {
    id: '5',
    title: 'Mentioned in Comment',
    message: 'Prof. Priya Sharma mentioned you in a comment on Criterion 2 discussion.',
    type: 'info',
    category: 'mentions',
    priority: 'low',
    read: true,
    timestamp: '2024-02-22T09:45:00Z',
    actionUrl: '/criteria',
    actionLabel: 'View Comment',
    sender: { name: 'Prof. Priya Sharma' }
  },
  {
    id: '6',
    title: 'SSR Version Generated',
    message: 'SSR Draft v2.1 has been generated successfully.',
    type: 'success',
    category: 'system',
    priority: 'medium',
    read: true,
    timestamp: '2024-02-21T18:20:00Z',
    actionUrl: '/ssr',
    actionLabel: 'View SSR',
    sender: { name: 'System' }
  },
  {
    id: '7',
    title: 'Document Expiring Soon',
    message: '3 documents are expiring within the next 30 days.',
    type: 'warning',
    category: 'documents',
    priority: 'high',
    read: false,
    timestamp: '2024-02-21T16:00:00Z',
    actionUrl: '/documents',
    actionLabel: 'Review Documents',
    sender: { name: 'System' }
  },
  {
    id: '8',
    title: 'New Team Member',
    message: 'Dr. Sunita Verma has joined your institution.',
    type: 'info',
    category: 'system',
    priority: 'low',
    read: true,
    timestamp: '2024-02-21T14:30:00Z',
    actionUrl: '/users',
    actionLabel: 'View Profile',
    sender: { name: 'System' }
  }
];

const notificationSettings = [
  {
    id: 'email-tasks',
    label: 'Task Updates',
    description: 'Get notified when tasks are assigned or due',
    email: true,
    push: true,
    inApp: true
  },
  {
    id: 'email-documents',
    label: 'Document Updates',
    description: 'Notifications about document approvals and uploads',
    email: true,
    push: false,
    inApp: true
  },
  {
    id: 'email-system',
    label: 'System Alerts',
    description: 'AI completions, exports, and system events',
    email: false,
    push: true,
    inApp: true
  },
  {
    id: 'email-mentions',
    label: 'Mentions & Comments',
    description: 'When someone mentions you or replies to your comments',
    email: true,
    push: true,
    inApp: true
  },
  {
    id: 'email-deadlines',
    label: 'Deadline Reminders',
    description: 'Reminders for upcoming deadlines and expiring documents',
    email: true,
    push: true,
    inApp: true
  },
  {
    id: 'email-security',
    label: 'Security Alerts',
    description: 'Login attempts, password changes, and security events',
    email: true,
    push: true,
    inApp: true
  }
];

const typeIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle
};

const typeColors = {
  info: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500'
};

const priorityColors: Record<NotificationPriority, string> = {
  low: 'bg-gray-400',
  medium: 'bg-blue-400',
  high: 'bg-amber-500',
  urgent: 'bg-red-500'
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activeTab, setActiveTab] = useState<NotificationCategory>('all');
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(notificationSettings);
  const { unreadCount, markAllAsRead } = useNotificationStore();

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return n.category === activeTab;
  });

  const unreadNotifications = notifications.filter(n => !n.read);
  const urgentNotifications = notifications.filter(n => n.priority === 'urgent' && !n.read);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    markAllAsRead();
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getCategoryCount = (category: NotificationCategory) => {
    if (category === 'all') return notifications.filter(n => !n.read).length;
    return notifications.filter(n => n.category === category && !n.read).length;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="h-8 w-8 text-primary" />
            {unreadNotifications.length > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                {unreadNotifications.length}
              </Badge>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground">
              Stay updated on your accreditation progress
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowSettings(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          {unreadNotifications.length > 0 && (
            <Button variant="outline" onClick={markAllNotificationsAsRead}>
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
          )}
        </div>
      </div>

      {/* Urgent Alerts Banner */}
      {urgentNotifications.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-medium text-red-900">
              {urgentNotifications.length} Urgent {urgentNotifications.length === 1 ? 'Alert' : 'Alerts'} Requiring Attention
            </h3>
            <p className="text-sm text-red-700 mt-1">
              You have urgent notifications that need immediate action.
            </p>
          </div>
          <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-100">
            View All
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications List */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as NotificationCategory)}>
              <TabsList className="grid grid-cols-5">
                <TabsTrigger value="all" className="relative">
                  All
                  {getCategoryCount('all') > 0 && (
                    <Badge className="ml-1 bg-primary text-white text-xs px-1.5 py-0">
                      {getCategoryCount('all')}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="tasks">
                  Tasks
                  {getCategoryCount('tasks') > 0 && (
                    <Badge className="ml-1 bg-primary text-white text-xs px-1.5 py-0">
                      {getCategoryCount('tasks')}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="documents">
                  Docs
                  {getCategoryCount('documents') > 0 && (
                    <Badge className="ml-1 bg-primary text-white text-xs px-1.5 py-0">
                      {getCategoryCount('documents')}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="mentions">
                  @Mentions
                  {getCategoryCount('mentions') > 0 && (
                    <Badge className="ml-1 bg-primary text-white text-xs px-1.5 py-0">
                      {getCategoryCount('mentions')}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="system">
                  System
                  {getCategoryCount('system') > 0 && (
                    <Badge className="ml-1 bg-primary text-white text-xs px-1.5 py-0">
                      {getCategoryCount('system')}
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <Bell className="h-12 w-12 mb-3 opacity-30" />
                  <p>No notifications</p>
                  <p className="text-sm">You're all caught up!</p>
                </div>
              ) : (
                <div className="divide-y">
                  {filteredNotifications.map((notification) => {
                    const Icon = typeIcons[notification.type];
                    return (
                      <div 
                        key={notification.id}
                        className={`p-4 hover:bg-muted/50 transition-colors ${
                          !notification.read ? 'bg-blue-50/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Icon */}
                          <div className={`p-2 rounded-full ${typeColors[notification.type]} flex-shrink-0`}>
                            <Icon className="h-4 w-4 text-white" />
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className={`font-medium ${!notification.read ? 'text-blue-900' : ''}`}>
                                    {notification.title}
                                  </p>
                                  <Badge className={`${priorityColors[notification.priority]} text-white text-xs`}>
                                    {notification.priority}
                                  </Badge>
                                  {!notification.read && (
                                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {notification.message}
                                </p>
                                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {formatTimestamp(notification.timestamp)}
                                  </span>
                                  {notification.sender && notification.sender.name !== 'System' && (
                                    <span className="flex items-center gap-1">
                                      from {notification.sender.name}
                                    </span>
                                  )}
                                </div>
                              </div>
                              
                              {/* Actions */}
                              <div className="flex items-center gap-1 flex-shrink-0">
                                {!notification.read && (
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-8 w-8"
                                    onClick={() => markAsRead(notification.id)}
                                  >
                                    <CheckCircle2 className="h-4 w-4" />
                                  </Button>
                                )}
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-destructive"
                                  onClick={() => deleteNotification(notification.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                            
                            {/* Action Button */}
                            {notification.actionUrl && (
                              <Button 
                                variant="link" 
                                className="p-0 h-auto mt-2 text-sm"
                                onClick={() => markAsRead(notification.id)}
                              >
                                {notification.actionLabel}
                                <ArrowRight className="h-3 w-3 ml-1" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Sidebar Stats & Quick Actions */}
        <div className="space-y-4">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>Unread</span>
                </div>
                <Badge>{unreadNotifications.length}</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span>Urgent</span>
                </div>
                <Badge variant="destructive">{urgentNotifications.length}</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Read</span>
                </div>
                <Badge variant="outline">{notifications.filter(n => n.read).length}</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <span>Total</span>
                </div>
                <Badge variant="outline">{notifications.length}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={markAllNotificationsAsRead}>
                <CheckCheck className="h-4 w-4 mr-2" />
                Mark All as Read
              </Button>
              <Button variant="outline" className="w-full justify-start text-destructive" onClick={clearAll}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All Notifications
              </Button>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">Pro Tip</p>
                  <p className="text-sm text-blue-700 mt-1">
                    Enable push notifications to stay updated on urgent tasks and deadlines even when you're not actively using the app.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Settings Dialog */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Customize how you receive notifications
                </CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowSettings(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <ScrollArea className="h-[400px]">
              <CardContent className="space-y-6">
                {settings.map((setting) => (
                  <div key={setting.id} className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <Label className="font-medium">{setting.label}</Label>
                        <p className="text-sm text-muted-foreground">{setting.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span className="text-sm">Email</span>
                        </div>
                        <Switch 
                          checked={setting.email}
                          onCheckedChange={(checked) => {
                            setSettings(prev => prev.map(s => 
                              s.id === setting.id ? { ...s, email: checked } : s
                            ));
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Smartphone className="h-4 w-4" />
                          <span className="text-sm">Push</span>
                        </div>
                        <Switch 
                          checked={setting.push}
                          onCheckedChange={(checked) => {
                            setSettings(prev => prev.map(s => 
                              s.id === setting.id ? { ...s, push: checked } : s
                            ));
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Bell className="h-4 w-4" />
                          <span className="text-sm">In-App</span>
                        </div>
                        <Switch 
                          checked={setting.inApp}
                          onCheckedChange={(checked) => {
                            setSettings(prev => prev.map(s => 
                              s.id === setting.id ? { ...s, inApp: checked } : s
                            ));
                          }}
                        />
                      </div>
                    </div>
                    <Separator />
                  </div>
                ))}
              </CardContent>
            </ScrollArea>
            <CardContent className="border-t pt-4">
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowSettings(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowSettings(false)}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
