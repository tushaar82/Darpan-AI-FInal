import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuthStore, useDashboardStore, useTaskStore, useDocumentStore, useInstitutionStore } from '@/store';
import { demoApi, helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { 
  FileText, 
  FolderOpen, 
  AlertTriangle, 
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  Award,
  Target,
  Zap,
  Users,
  BookOpen
} from 'lucide-react';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { institution } = useInstitutionStore();
  const { 
    criterionProgress, 
    cgpaSimulation, 
    ssrCompletionPercentage, 
    submissionWindow,
    setCriterionProgress,
    setCgpaSimulation,
    setSsrCompletionPercentage,
    setSubmissionWindow
  } = useDashboardStore();
  const { tasks } = useTaskStore();
  const { evidenceGaps, setEvidenceGaps } = useDocumentStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!institution) return;
      
      try {
        const data = await demoApi.getDashboardData();
        setCriterionProgress(data.criterionProgress);
        setCgpaSimulation(data.cgpaSimulation);
        setSsrCompletionPercentage(data.ssrCompletionPercentage);
        setSubmissionWindow(data.submissionWindow);
        
        const gaps = await demoApi.getEvidenceGaps();
        setEvidenceGaps(gaps);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, [institution, setCriterionProgress, setCgpaSimulation, setSsrCompletionPercentage, setSubmissionWindow, setEvidenceGaps]);

  const getGradeColor = (grade: string) => {
    if (grade === 'A++') return 'text-green-500';
    if (grade === 'A+') return 'text-blue-500';
    if (grade === 'A') return 'text-indigo-500';
    return 'text-amber-500';
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending' || t.status === 'in_progress').slice(0, 5);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}
          </p>
        </div>
        <HelpDrawer content={helpContent.dashboard} />
      </div>

      {/* CGPA Overview Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Projected CGPA</p>
                <p className="text-4xl font-bold mt-1">
                  {cgpaSimulation?.projectedCGPA.toFixed(2)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className={getGradeColor(cgpaSimulation?.projectedGrade || '')}>
                    <Award className="h-3 w-3 mr-1" />
                    {cgpaSimulation?.projectedGrade} Grade
                  </Badge>
                  {cgpaSimulation && cgpaSimulation.pointsToTarget > 0 && (
                    <span className="text-xs text-muted-foreground">
                      Need {cgpaSimulation.pointsToTarget} more for {cgpaSimulation.targetGrade}
                    </span>
                  )}
                </div>
              </div>
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="h-10 w-10 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">SSR Completion</p>
                <p className="text-3xl font-bold mt-1">{ssrCompletionPercentage}%</p>
                <Progress value={ssrCompletionPercentage} className="w-24 h-2 mt-2" />
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Days to Submission</p>
                <p className="text-3xl font-bold mt-1">{submissionWindow?.daysAway}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Target: {submissionWindow?.date}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Criterion Progress */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Criterion-wise Progress</CardTitle>
                <CardDescription>Track completion across all 7 NAAC criteria</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/criteria')}>
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criterionProgress.map((criterion) => (
                  <div key={criterion.criterionId} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">C{criterion.criterionId}:</span>
                        <span className="text-muted-foreground">{criterion.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">
                          {criterion.metricsCompleted}/{criterion.totalMetrics} metrics
                        </span>
                        <span className="font-medium w-16 text-right">
                          {criterion.currentScore}/{criterion.maxScore}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress 
                        value={criterion.percentage} 
                        className="flex-1 h-2"
                      />
                      <span className="text-xs text-muted-foreground w-10">
                        {criterion.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                AI Recommendations to Reach {cgpaSimulation?.targetGrade}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cgpaSimulation?.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">{index + 1}</span>
                    </div>
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Quick Actions & Tasks */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => navigate('/documents')}
              >
                <FolderOpen className="mr-2 h-4 w-4" />
                Upload Documents
                {evidenceGaps > 0 && (
                  <Badge variant="destructive" className="ml-auto">{evidenceGaps}</Badge>
                )}
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => navigate('/aqar')}
              >
                <Calendar className="mr-2 h-4 w-4" />
                Generate AQAR
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => navigate('/ssr')}
              >
                <BookOpen className="mr-2 h-4 w-4" />
                AI Review SSR
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => navigate('/dvv')}
              >
                <AlertTriangle className="mr-2 h-4 w-4" />
                DVV Prep
              </Button>
            </CardContent>
          </Card>

          {/* My Tasks */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>My Tasks</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')}>
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {pendingTasks.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                      <p>No pending tasks</p>
                    </div>
                  ) : (
                    pendingTasks.map((task) => (
                      <div 
                        key={task.id} 
                        className="p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors"
                        onClick={() => navigate('/tasks')}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{task.title}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {task.description}
                            </p>
                          </div>
                          <Badge 
                            variant={task.priority === 'high' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {task.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Team Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Team Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="flex-1">Dr. Amit Patel uploaded documents</span>
                  <span className="text-xs text-muted-foreground">2h ago</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="flex-1">Criterion 3 narrative approved</span>
                  <span className="text-xs text-muted-foreground">5h ago</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="flex-1">New task assigned to you</span>
                  <span className="text-xs text-muted-foreground">1d ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
