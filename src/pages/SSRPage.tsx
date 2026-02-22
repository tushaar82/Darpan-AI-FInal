import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useDashboardStore } from '@/store';
import { helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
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
  Award
} from 'lucide-react';

const ssrSteps = [
  {
    id: 'executive',
    title: 'Executive Summary',
    description: 'Review AI-generated 5000-word executive summary',
    status: 'complete'
  },
  {
    id: 'profile',
    title: 'College Profile',
    description: 'Verify 22 mandatory NAAC profile fields',
    status: 'complete'
  },
  {
    id: 'criteria',
    title: 'Criterion-wise Review',
    description: 'Review QnM data and QlM narratives for all 7 criteria',
    status: 'in_progress'
  },
  {
    id: 'generate',
    title: 'Generate Final SSR',
    description: 'Compile and generate the final SSR PDF',
    status: 'pending'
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
  const { ssrCompletionPercentage, cgpaSimulation } = useDashboardStore();
  const [activeTab, setActiveTab] = useState('wizard');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [selectedCriteria, setSelectedCriteria] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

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
        <HelpDrawer content={helpContent.ssr} />
      </div>

      {/* Progress Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SSR Completion</p>
                <p className="text-3xl font-bold">{ssrCompletionPercentage}%</p>
                <Progress value={ssrCompletionPercentage} className="w-48 h-2 mt-2" />
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Projected CGPA</p>
              <p className="text-3xl font-bold">{cgpaSimulation?.projectedCGPA.toFixed(2)}</p>
              <Badge variant="outline" className="mt-1">
                <Award className="h-3 w-3 mr-1" />
                {cgpaSimulation?.projectedGrade} Grade
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="wizard">Generation Wizard</TabsTrigger>
          <TabsTrigger value="criteria">Criterion Review</TabsTrigger>
          <TabsTrigger value="history">Version History</TabsTrigger>
        </TabsList>

        <TabsContent value="wizard" className="space-y-6">
          {/* Steps */}
          <div className="grid md:grid-cols-4 gap-4">
            {ssrSteps.map((step, index) => (
              <Card 
                key={step.id} 
                className={step.status === 'complete' ? 'border-green-200 bg-green-50/50' : ''}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                      ${step.status === 'complete' ? 'bg-green-500 text-white' : 
                        step.status === 'in_progress' ? 'bg-primary text-primary-foreground' : 
                        'bg-muted text-muted-foreground'}
                    `}>
                      {step.status === 'complete' ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{step.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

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

          {/* Generate Section */}
          <Card>
            <CardHeader>
              <CardTitle>Generate Final SSR</CardTitle>
              <CardDescription>
                Compile all criterion data into a submission-ready SSR PDF
              </CardDescription>
            </CardHeader>
            <CardContent>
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
                    <Checkbox id="includeEvidence" defaultChecked />
                    <label htmlFor="includeEvidence" className="text-sm">
                      Include evidence document references
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="includeTemplates" defaultChecked />
                    <label htmlFor="includeTemplates" className="text-sm">
                      Generate data templates ZIP
                    </label>
                  </div>
                  
                  <Alert className="bg-amber-50 border-amber-200">
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                    <AlertDescription className="text-amber-700">
                      Ensure all criterion narratives are approved before generating the final SSR.
                      Criterion 4 narrative is still pending approval.
                    </AlertDescription>
                  </Alert>

                  <div className="flex gap-3">
                    <Button onClick={handleGenerateSSR}>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate SSR
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Draft
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="criteria" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Criterion-wise Status</CardTitle>
              <CardDescription>
                Review and approve each criterion before SSR generation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criterionStatus.map((criterion) => (
                  <div 
                    key={criterion.id} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Checkbox 
                        checked={selectedCriteria.includes(criterion.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCriteria([...selectedCriteria, criterion.id]);
                          } else {
                            setSelectedCriteria(selectedCriteria.filter(id => id !== criterion.id));
                          }
                        }}
                      />
                      <div>
                        <p className="font-medium">C{criterion.id}: {criterion.name}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-muted-foreground">
                            QnM: {getStatusBadge(criterion.qnm)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            QlM: {getStatusBadge(criterion.qlm)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-medium">{criterion.score}</span>
                      <Button variant="ghost" size="sm">
                        Review
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                SSR Version History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { version: 2, date: '2024-12-10', cgpa: 3.62, grade: 'A+', status: 'final' },
                  { version: 1, date: '2024-12-01', cgpa: 3.45, grade: 'A', status: 'draft' }
                ].map((ssr) => (
                  <div 
                    key={ssr.version} 
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Version {ssr.version}</p>
                        <p className="text-sm text-muted-foreground">
                          Generated on {new Date(ssr.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">CGPA: {ssr.cgpa}</p>
                        <Badge variant="outline">{ssr.grade}</Badge>
                      </div>
                      <Badge variant={ssr.status === 'final' ? 'default' : 'secondary'}>
                        {ssr.status === 'final' ? 'Final' : 'Draft'}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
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
