import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  Clock,
  Plus,
  MoreHorizontal,
  Target,
  TrendingUp,
  Award,
  Building2,
  BookOpen,
  BarChart3
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { helpContent } from '@/api/demoApi';

interface IQACMember {
  id: string;
  name: string;
  role: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  isActive: boolean;
  joinedDate: string;
}

interface AQARSubmission {
  year: string;
  status: 'completed' | 'in_progress' | 'pending';
  submittedDate?: string;
  score?: number;
}

interface Meeting {
  id: string;
  title: string;
  date: string;
  type: 'regular' | 'special' | 'annual';
  attendees: number;
  minutesStatus: 'draft' | 'approved' | 'pending';
  actions: number;
}

const mockMembers: IQACMember[] = [
  { id: '1', name: 'Dr. Rajesh Kumar', role: 'Chairperson', department: 'Management', designation: 'Principal', email: 'principal@college.edu', phone: '+91 98765 43210', isActive: true, joinedDate: '2022-04-01' },
  { id: '2', name: 'Dr. Priya Sharma', role: 'Coordinator', department: 'Computer Science', designation: 'Professor', email: 'iqac@college.edu', phone: '+91 98765 43211', isActive: true, joinedDate: '2022-04-01' },
  { id: '3', name: 'Dr. Amit Patel', role: 'Member', department: 'Commerce', designation: 'Associate Professor', email: 'amit@college.edu', phone: '+91 98765 43212', isActive: true, joinedDate: '2022-06-15' },
  { id: '4', name: 'Prof. Sunita Devi', role: 'Member', department: 'English', designation: 'Assistant Professor', email: 'sunita@college.edu', phone: '+91 98765 43213', isActive: true, joinedDate: '2022-06-15' },
  { id: '5', name: 'Dr. External Expert', role: 'External Member', department: 'Industry', designation: 'Industry Expert', email: 'external@industry.com', phone: '+91 98765 43214', isActive: true, joinedDate: '2022-08-01' },
];

const mockAQARs: AQARSubmission[] = [
  { year: '2022-23', status: 'completed', submittedDate: '2023-06-15', score: 3.42 },
  { year: '2023-24', status: 'completed', submittedDate: '2024-06-10', score: 3.51 },
  { year: '2024-25', status: 'in_progress' },
];

const mockMeetings: Meeting[] = [
  { id: '1', title: 'Monthly Review Meeting', date: '2024-01-15', type: 'regular', attendees: 8, minutesStatus: 'approved', actions: 5 },
  { id: '2', title: 'AQAR Preparation Meeting', date: '2024-02-10', type: 'special', attendees: 10, minutesStatus: 'approved', actions: 8 },
  { id: '3', title: 'Strategic Planning Session', date: '2024-03-05', type: 'annual', attendees: 12, minutesStatus: 'draft', actions: 12 },
];

export function IQACPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');

  const canManageIQAC = user?.role === 'principal' || user?.role === 'iqac_coordinator';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">IQAC Management</h1>
          <p className="text-muted-foreground mt-1">
            Internal Quality Assurance Cell - Monitor and manage institutional quality metrics
          </p>
        </div>
        <HelpDrawer content={helpContent.iqac} />
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">IQAC Members</p>
                <p className="text-2xl font-bold">{mockMembers.length}</p>
              </div>
              <Users className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Meetings This Year</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Latest AQAR Score</p>
                <p className="text-2xl font-bold">3.51</p>
              </div>
              <Award className="h-8 w-8 text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Action Items</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Target className="h-8 w-8 text-amber-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="aqar">AQAR History</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Quality Enhancement Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Academic Excellence</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Infrastructure Development</span>
                    <span className="text-sm font-medium">72%</span>
                  </div>
                  <Progress value={72} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Student Support Systems</span>
                    <span className="text-sm font-medium">90%</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Faculty Development</span>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Key Quality Indicators
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span className="text-sm">Student-Faculty Ratio</span>
                  </div>
                  <Badge variant="secondary">15:1</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="text-sm">Classroom Utilization</span>
                  </div>
                  <Badge variant="secondary">78%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-sm">Placement Rate</span>
                  </div>
                  <Badge variant="secondary">92%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm">Research Publications</span>
                  </div>
                  <Badge variant="secondary">45/year</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming IQAC Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Quarterly Review Meeting</h4>
                    <p className="text-sm text-muted-foreground">March 15, 2024 • 2:00 PM</p>
                  </div>
                  <Badge>Upcoming</Badge>
                </div>
                <div className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">AQAR 2024-25 Draft Submission</h4>
                    <p className="text-sm text-muted-foreground">Deadline: June 30, 2025</p>
                  </div>
                  <Badge variant="outline">In Progress</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Members Tab */}
        <TabsContent value="members">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>IQAC Committee Members</CardTitle>
                <CardDescription>Manage Internal Quality Assurance Cell composition</CardDescription>
              </div>
              {canManageIQAC && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Member
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {mockMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-medium text-sm">{member.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-muted-foreground">{member.designation}, {member.department}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={member.role === 'Chairperson' ? 'default' : 'secondary'} className="text-xs">
                            {member.role}
                          </Badge>
                          {member.isActive && (
                            <Badge variant="outline" className="text-xs text-green-600">Active</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right text-sm text-muted-foreground">
                        <p>{member.email}</p>
                        <p>{member.phone}</p>
                      </div>
                      {canManageIQAC && (
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>IQAC Meetings</CardTitle>
                <CardDescription>Track meeting minutes and action items</CardDescription>
              </div>
              {canManageIQAC && (
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMeetings.map((meeting) => (
                  <div key={meeting.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{meeting.title}</h4>
                        <p className="text-sm text-muted-foreground">{new Date(meeting.date).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={meeting.type === 'annual' ? 'default' : 'secondary'}>
                          {meeting.type.charAt(0).toUpperCase() + meeting.type.slice(1)}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {meeting.attendees} attendees
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4" />
                        {meeting.actions} action items
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Minutes: {meeting.minutesStatus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AQAR Tab */}
        <TabsContent value="aqar">
          <Card>
            <CardHeader>
              <CardTitle>Annual Quality Assurance Report History</CardTitle>
              <CardDescription>Track past AQAR submissions and scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAQARs.map((aqar) => (
                  <div key={aqar.year} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">AQAR {aqar.year}</h4>
                        {aqar.submittedDate && (
                          <p className="text-sm text-muted-foreground">
                            Submitted: {new Date(aqar.submittedDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {aqar.score && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{aqar.score}</p>
                          <p className="text-xs text-muted-foreground">CGPA Score</p>
                        </div>
                      )}
                      <Badge 
                        variant={aqar.status === 'completed' ? 'default' : aqar.status === 'in_progress' ? 'secondary' : 'outline'}
                      >
                        {aqar.status === 'completed' ? 'Completed' : aqar.status === 'in_progress' ? 'In Progress' : 'Pending'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
