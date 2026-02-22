import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Users, 
  GraduationCap, 
  Building2,
  TrendingUp,
  Star,
  BarChart3,
  Plus,
  Download,
  Calendar,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { helpContent } from '@/api/demoApi';

interface FeedbackSurvey {
  id: string;
  title: string;
  type: 'student' | 'faculty' | 'alumni' | 'employer';
  academicYear: string;
  status: 'active' | 'closed' | 'draft';
  responses: number;
  targetResponses: number;
  startDate: string;
  endDate: string;
  avgRating?: number;
}

interface FeedbackCriterion {
  name: string;
  rating: number;
  maxRating: number;
  responses: number;
}

const mockSurveys: FeedbackSurvey[] = [
  {
    id: '1',
    title: 'Student Satisfaction Survey 2023-24',
    type: 'student',
    academicYear: '2023-24',
    status: 'active',
    responses: 450,
    targetResponses: 600,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    avgRating: 4.2
  },
  {
    id: '2',
    title: 'Faculty Feedback on Infrastructure',
    type: 'faculty',
    academicYear: '2023-24',
    status: 'closed',
    responses: 28,
    targetResponses: 32,
    startDate: '2023-12-01',
    endDate: '2023-12-15',
    avgRating: 3.8
  },
  {
    id: '3',
    title: 'Alumni Feedback Survey',
    type: 'alumni',
    academicYear: '2023-24',
    status: 'closed',
    responses: 125,
    targetResponses: 200,
    startDate: '2023-11-01',
    endDate: '2023-11-30',
    avgRating: 4.1
  },
  {
    id: '4',
    title: 'Employer Feedback - Placement Cell',
    type: 'employer',
    academicYear: '2023-24',
    status: 'draft',
    responses: 0,
    targetResponses: 50,
    startDate: '2024-02-01',
    endDate: '2024-03-01'
  }
];

const studentFeedbackCriteria: FeedbackCriterion[] = [
  { name: 'Teaching Quality', rating: 4.3, maxRating: 5, responses: 450 },
  { name: 'Course Curriculum', rating: 4.1, maxRating: 5, responses: 448 },
  { name: 'Infrastructure & Facilities', rating: 3.9, maxRating: 5, responses: 445 },
  { name: 'Library Resources', rating: 4.0, maxRating: 5, responses: 442 },
  { name: 'Laboratory Equipment', rating: 3.8, maxRating: 5, responses: 440 },
  { name: 'Sports & Extracurricular', rating: 4.2, maxRating: 5, responses: 438 },
  { name: 'Administrative Support', rating: 3.7, maxRating: 5, responses: 435 },
  { name: 'Career Guidance', rating: 4.0, maxRating: 5, responses: 430 }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'student': return GraduationCap;
    case 'faculty': return Users;
    case 'alumni': return Building2;
    case 'employer': return TrendingUp;
    default: return MessageSquare;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'student': return 'bg-blue-500';
    case 'faculty': return 'bg-green-500';
    case 'alumni': return 'bg-purple-500';
    case 'employer': return 'bg-amber-500';
    default: return 'bg-gray-500';
  }
};

export function FeedbackPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('surveys');

  const canManageFeedback = user?.role === 'principal' || user?.role === 'iqac_coordinator';

  const activeSurveys = mockSurveys.filter(s => s.status === 'active');
  const totalResponses = mockSurveys.reduce((sum, s) => sum + s.responses, 0);
  const avgRating = mockSurveys
    .filter(s => s.avgRating)
    .reduce((sum, s, _, arr) => sum + (s.avgRating || 0) / arr.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Feedback Management</h1>
          <p className="text-muted-foreground mt-1">
            Collect and analyze feedback from students, faculty, alumni, and employers
          </p>
        </div>
        <div className="flex gap-2">
          {canManageFeedback && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Survey
            </Button>
          )}
          <HelpDrawer content={helpContent.feedback} />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Surveys</p>
                <p className="text-2xl font-bold">{activeSurveys.length}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Responses</p>
                <p className="text-2xl font-bold">{totalResponses}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
                <p className="text-2xl font-bold">{avgRating.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">out of 5</p>
              </div>
              <Star className="h-8 w-8 text-amber-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold">78%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 lg:w-auto">
          <TabsTrigger value="surveys">Surveys</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Surveys Tab */}
        <TabsContent value="surveys" className="space-y-4">
          <div className="grid gap-4">
            {mockSurveys.map((survey) => {
              const Icon = getTypeIcon(survey.type);
              const responseRate = (survey.responses / survey.targetResponses) * 100;
              
              return (
                <Card key={survey.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className={`w-12 h-12 rounded-lg ${getTypeColor(survey.type)} bg-opacity-10 flex items-center justify-center`}>
                          <Icon className="h-6 w-6 text-white" style={{ color: 'inherit' }} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{survey.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="capitalize">{survey.type}</Badge>
                            <Badge 
                              variant={survey.status === 'active' ? 'default' : survey.status === 'closed' ? 'secondary' : 'outline'}
                              className="capitalize"
                            >
                              {survey.status}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{survey.academicYear}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {survey.avgRating && (
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                              <span className="font-bold">{survey.avgRating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">avg rating</p>
                          </div>
                        )}
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">
                          {survey.responses} of {survey.targetResponses} responses
                        </span>
                        <span className="font-medium">{responseRate.toFixed(0)}%</span>
                      </div>
                      <Progress value={responseRate} className="h-2" />
                      <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(survey.startDate).toLocaleDateString()} - {new Date(survey.endDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Student Satisfaction Analysis
              </CardTitle>
              <CardDescription>Based on Student Satisfaction Survey 2023-24</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {studentFeedbackCriteria.map((criterion) => (
                <div key={criterion.name}>
                  <div className="flex justify-between mb-2">
                    <div>
                      <span className="font-medium">{criterion.name}</span>
                      <span className="text-sm text-muted-foreground ml-2">({criterion.responses} responses)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${star <= Math.round(criterion.rating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="font-bold w-8">{criterion.rating}</span>
                    </div>
                  </div>
                  <Progress value={(criterion.rating / criterion.maxRating) * 100} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">Strong Teaching Quality</p>
                    <p className="text-sm text-green-700">Teaching Quality received the highest rating at 4.3/5</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900">Areas for Improvement</p>
                    <p className="text-sm text-amber-700">Administrative Support and Lab Equipment need attention</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">High Participation</p>
                    <p className="text-sm text-blue-700">75% response rate indicates strong engagement</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Action Items from Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    'Upgrade laboratory equipment in CS department',
                    'Streamline administrative processes',
                    'Enhance library digital resources',
                    'Organize more career guidance sessions'
                  ].map((action, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-xs font-medium">{index + 1}</span>
                      </div>
                      <span className="text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Feedback Reports</CardTitle>
              <CardDescription>Download comprehensive feedback analysis reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { title: 'Student Satisfaction Report 2023-24', date: 'Jan 2024', size: '2.4 MB' },
                  { title: 'Faculty Feedback Analysis', date: 'Dec 2023', size: '1.8 MB' },
                  { title: 'Alumni Feedback Summary', date: 'Nov 2023', size: '3.1 MB' },
                  { title: 'Annual Feedback Compilation', date: 'Jun 2023', size: '5.2 MB' }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BarChart3 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{report.title}</h4>
                        <p className="text-sm text-muted-foreground">Generated: {report.date} • {report.size}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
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
