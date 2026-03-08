import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useDashboardStore } from '@/store';
import { helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { RBACGuard, CountdownTimer } from '@/components/onboarding';
import { 
  FileText, 
  Sparkles,
  CheckCircle2, 
  AlertCircle,
  Download,
  Eye,
  Loader2,
  History,
  ArrowRight,
  Award,
  Clock,
  Target,
  AlertTriangle,
  BookOpen,
  UserCheck,
  FileCheck,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ssrSteps = [
  {
    id: 'executive',
    title: 'Executive Summary',
    description: 'Review AI-generated 5000-word executive summary',
    status: 'complete',
    what: 'Review the AI-generated executive summary that introduces your institution to NAAC assessors.',
    why: 'The executive summary sets the first impression. A well-crafted summary helps assessors understand your institution\'s strengths.',
    deadline: 'Must be approved before SSR generation',
    path: '/ssr?tab=executive'
  },
  {
    id: 'profile',
    title: 'College Profile',
    description: 'Verify 22 mandatory NAAC profile fields',
    status: 'complete',
    what: 'Verify all 22 mandatory institutional profile fields including basic information, contact details, and recognition status.',
    why: 'Profile accuracy is critical. Any discrepancies can lead to rejection or delays in the accreditation process.',
    deadline: 'Must be 100% complete before submission',
    path: '/dashboard'
  },
  {
    id: 'criteria',
    title: 'Criterion-wise Review',
    description: 'Review QnM data and QlM narratives for all 7 criteria',
    status: 'in_progress',
    what: 'Review and approve quantitative metrics (QnM) and qualitative narratives (QlM) for all 7 NAAC criteria.',
    why: 'These form the core of your SSR. Each criterion contributes to your final CGPA score.',
    deadline: 'Complete review 1 week before submission deadline',
    path: '/criteria'
  },
  {
    id: 'generate',
    title: 'Generate Final SSR',
    description: 'Compile and generate the final SSR PDF',
    status: 'pending',
    what: 'Generate the final SSR PDF containing all criteria data, narratives, annexures, and supporting information.',
    why: 'This is your official submission document to NAAC. Once submitted, changes are not allowed.',
    deadline: 'Submit before the window closes (see countdown)',
    path: '/ssr?tab=generate'
  }
];

const criterionStatus = [
  { id: 1, name: 'Curricular Aspects', qnm: 'complete', qlm: 'complete', score: '90/100' },
  { id: 2, name: 'Teaching-Learning & Evaluation', qnm: 'complete', qlm: 'in_review', score: '280/350' },
  { id: 3, name: 'Research, Innovations & Extension', qnm: 'complete', qlm: 'complete', score: '98/120' },
  { id: 4, name: 'Infrastructure & Learning Resources', qnm: 'complete', qlm: 'pending', score: '75/100' },
  { id: 5, name: 'Student Support & Progression', qnm: 'complete', qlm: 'complete', score: '105/130' },
  { id: 6, name: 'Governance, Leadership & Management', qnm: 'complete', qlm: 'complete', score: '85/100' },
  { id: 7, name: 'Institutional Values & Best Practices', qnm: 'complete', qlm: 'complete', score: '88/100' },
];

export function SSRPage() {
  const navigate = useNavigate();
  const { ssrCompletionPercentage, cgpaSimulation } = useDashboardStore();
  const [activeTab, setActiveTab] = useState('wizard');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [selectedCriteria, setSelectedCriteria] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  // Mock submission deadline - 45 days from now
  const submissionDeadline = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000);

  const handleGenerateSSR = async () => {
    setIsGenerating(true);
    setGenerationStep(1);
    
    // Simulate generation steps
    for (let i = 1; i <= 5; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setGenerationStep(i + 1);
    }
    
    setIsGenerating(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'complete':
        return <Badge variant="outline" className="text-green-500"><CheckCircle2 className="h-3 w-3 mr-1" /> Approved</Badge>;
      case 'in_review':
        return <Badge variant="outline" className="text-blue-500"><Eye className="h-3 w-3 mr-1" /> In Review</Badge>;
      case 'pending':
        return <Badge variant="outline" className="text-amber-500"><AlertCircle className="h-3 w-3 mr-1" /> Pending</Badge>;
      default:
        return null;
    }
  };

  const generationSteps = [
    'Formatting all 93 metrics...',
    'Embedding evidence links...',
    'Generating annexures...',
    'Creating data templates...',
    'Compiling to PDF...'
  ];

  const completedSteps = ssrSteps.filter(s => s.status === 'complete').length;
  const canGenerate = completedSteps >= 3;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">SSR Generation</h1>
          <p className="text-muted-foreground">
            Generate your Self Study Report for NAAC submission
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm px-3 py-1">
            <Clock className="h-4 w-4 mr-2" />
            Due: {submissionDeadline.toLocaleDateString()}
          </Badge>
          <HelpDrawer content={helpContent.ssr} />
        </div>
      </div>

      {/* Important Alert */}
      <Alert className="border-amber-200 bg-amber-50/50">
        <AlertTriangle className="h-5 w-5 text-amber-600" />
        <AlertTitle className="text-amber-800">Important: SSR Submission Requirements</AlertTitle>
        <AlertDescription className="text-amber-700 space-y-2">
          <p><strong>What:</strong> The Self Study Report (SSR) is your official submission document to NAAC containing all institutional data across 7 criteria.</p>
          <p><strong>Why:</strong> NAAC assessors evaluate your institution based solely on this document. A complete and accurate SSR is essential for achieving your target grade.</p>
          <p><strong>Deadline:</strong> Your submission window closes in 45 days. Ensure all criteria are reviewed and approved before generating the final SSR.</p>
        </AlertDescription>
      </Alert>

      {/* Countdown Timer */}
      <CountdownTimer 
        targetDate={submissionDeadline} 
        title="Time Until SSR Submission Deadline"
      />

      {/* Progress Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SSR Completion</p>
                <p className="text-2xl font-bold">{ssrCompletionPercentage}%</p>
                <Progress value={ssrCompletionPercentage} className="w-32 h-2 mt-1" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center">
                <Award className="h-7 w-7 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Projected CGPA</p>
                <p className="text-2xl font-bold">{cgpaSimulation?.projectedCGPA.toFixed(2)}</p>
                <Badge variant="outline" className="mt-1">
                  {cgpaSimulation?.projectedGrade} Grade
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Steps Completed</p>
                <p className="text-2xl font-bold">{completedSteps}/4</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {canGenerate ? 'Ready to generate!' : `${4 - completedSteps} steps remaining`}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Wizard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            SSR Preparation Steps
          </CardTitle>
          <CardDescription>
            Complete all steps before generating your final SSR
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {ssrSteps.map((step, index) => {
              const Icon = step.status === 'complete' ? CheckCircle2 : 
                          step.status === 'in_progress' ? AlertCircle : 
                          Clock;
              
              return (
                <div 
                  key={step.id}
                  className={cn(
                    "relative flex gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer",
                    step.status === 'complete' ? 'border-green-200 bg-green-50/50' :
                    step.status === 'in_progress' ? 'border-primary bg-primary/5' :
                    'border-muted bg-muted/30',
                    step.status === 'pending' && 'opacity-60'
                  )}
                  onClick={() => navigate(step.path)}
                >
                  {/* Step Number */}
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                    step.status === 'complete' ? 'bg-green-500 text-white' :
                    step.status === 'in_progress' ? 'bg-primary text-primary-foreground' :
                    'bg-muted text-muted-foreground'
                  )}>
                    {step.status === 'complete' ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="font-semibold">{index + 1}</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={cn(
                          "font-semibold",
                          step.status === 'complete' && "text-green-700"
                        )}>
                          {step.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {step.description}
                        </p>
                      </div>
                      <Badge variant={step.status === 'complete' ? 'default' : step.status === 'in_progress' ? 'secondary' : 'outline'}>
                        {step.status === 'complete' ? 'Complete' : step.status === 'in_progress' ? 'In Progress' : 'Pending'}
                      </Badge>
                    </div>

                    {/* What/Why/Deadline */}
                    <div className="mt-3 space-y-1.5 text-sm">
                      <p className="text-blue-600 flex items-start gap-2">
                        <Target className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span><strong>What:</strong> {step.what}</span>
                      </p>
                      <p className="text-green-600 flex items-start gap-2">
                        <Zap className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span><strong>Why:</strong> {step.why}</span>
                      </p>
                      <p className="text-amber-600 flex items-start gap-2">
                        <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span><strong>Deadline:</strong> {step.deadline}</span>
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="h-5 w-5 text-muted-foreground self-center" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="wizard">Generation Wizard</TabsTrigger>
          <TabsTrigger value="criteria">Criterion Review</TabsTrigger>
          <TabsTrigger value="history">Version History</TabsTrigger>
        </TabsList>

        <TabsContent value="wizard" className="space-y-6">
          {/* Executive Summary Preview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                    AI-Generated Executive Summary
                  </CardTitle>
                  <CardDescription>
                    Review and edit the 5000-word executive summary
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-green-500">
                  <CheckCircle2 className="h-3 w-3 mr-1" /> Approved
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg max-h-64 overflow-auto">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  St. Xavier's College of Engineering, established in 1995, is a premier institution 
                  affiliated to Mumbai University. The college has consistently strived for excellence 
                  in technical education and has made significant contributions to the field of 
                  engineering education in Maharashtra...
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground mt-4">
                  The institution's vision is to become a center of excellence in engineering education, 
                  research, and innovation. The mission focuses on providing quality education, fostering 
                  research culture, and developing socially responsible engineers...
                </p>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Full
                </Button>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Generate Section - RBAC Protected */}
          <RBACGuard requiredPermission="generate_ssr">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Generate Final SSR
                </CardTitle>
                <CardDescription>
                  Compile all criterion data into a submission-ready SSR PDF
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!canGenerate && (
                  <Alert className="mb-4 border-amber-200 bg-amber-50">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    <AlertTitle className="text-amber-800">Prerequisites Not Met</AlertTitle>
                    <AlertDescription className="text-amber-700">
                      Complete all 4 preparation steps before generating the final SSR. 
                      Current progress: {completedSteps}/4 steps.
                    </AlertDescription>
                  </Alert>
                )}

                {isGenerating ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="font-medium">
                        {generationSteps[generationStep - 1] || 'Finalizing...'}
                      </span>
                    </div>
                    <Progress value={(generationStep / 5) * 100} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      Step {generationStep} of 5
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Checkbox id="includeAll" defaultChecked />
                      <label htmlFor="includeAll" className="text-sm">
                        Include all 7 criteria in SSR
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="includeTemplates" defaultChecked />
                      <label htmlFor="includeTemplates" className="text-sm">
                        Include data templates ZIP
                      </label>
                    </div>
                    <Button 
                      onClick={handleGenerateSSR} 
                      disabled={!canGenerate}
                      className="w-full"
                      size="lg"
                    >
                      <Download className="h-5 w-5 mr-2" />
                      Generate SSR PDF
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      This action requires "generate_ssr" permission. 
                      Only Principal and IQAC Coordinator can generate the final SSR.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </RBACGuard>

          {/* Fallback for unauthorized users */}
          <RBACGuard 
            requiredPermission="generate_ssr" 
            showUnauthorizedMessage={false}
            fallback={
              <Card className="border-amber-200 bg-amber-50/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <UserCheck className="h-8 w-8 text-amber-600" />
                    <div>
                      <h4 className="font-semibold text-amber-800">SSR Generation Restricted</h4>
                      <p className="text-sm text-amber-700 mt-1">
                        Only the Principal or IQAC Coordinator can generate the final SSR. 
                        Please contact them if you believe the SSR is ready for generation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            }
          />
        </TabsContent>

        <TabsContent value="criteria">
          <Card>
            <CardHeader>
              <CardTitle>Criterion-wise Status</CardTitle>
              <CardDescription>
                Review completion status for each criterion
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criterionStatus.map((criterion) => (
                  <div 
                    key={criterion.id} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                    onClick={() => navigate(`/criteria?c=${criterion.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center font-semibold">
                        C{criterion.id}
                      </div>
                      <div>
                        <p className="font-medium">{criterion.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">QnM:</span>
                          {getStatusBadge(criterion.qnm)}
                          <span className="text-xs text-muted-foreground ml-2">QlM:</span>
                          {getStatusBadge(criterion.qlm)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{criterion.score}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                SSR Version History
              </CardTitle>
              <CardDescription>
                Previously generated SSR versions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <FileCheck className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="font-medium">Version 2.0 - Final</p>
                      <p className="text-sm text-muted-foreground">Generated on Dec 10, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-green-500">Final</Badge>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Version 1.0 - Draft</p>
                      <p className="text-sm text-muted-foreground">Generated on Dec 1, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Draft</Badge>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
