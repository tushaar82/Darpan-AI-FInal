import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useInstitutionStore } from '@/store';
import { demoApi, helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { RBACGuard, CountdownTimer } from '@/components/onboarding';
import { 
  Calendar, 
  FileText, 
  CheckCircle2, 
  Clock,
  Download,
  ExternalLink,
  Sparkles,
  Loader2,
  History,
  Eye,
  AlertTriangle,
  Target,
  Zap,
  BookOpen,
  ArrowRight,
  Award,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

const academicYears = ['2023-24', '2022-23', '2021-22', '2020-21', '2019-20'];

const aqarSteps = [
  {
    id: 'select_year',
    title: 'Select Academic Year',
    description: 'Choose the year for AQAR generation',
    status: 'complete',
    what: 'Select the academic year for which you want to generate the AQAR report.',
    why: 'AQAR must be submitted annually for every academic year.',
    deadline: 'Before June 30 of each year',
  },
  {
    id: 'review_data',
    title: 'Review Auto-Populated Data',
    description: 'Verify data imported from existing records',
    status: 'in_progress',
    what: 'Review data that has been automatically populated from your criteria entries and documents.',
    why: 'While most data is auto-populated, verification ensures accuracy before submission.',
    deadline: 'Complete within 1 week of starting',
  },
  {
    id: 'fill_remaining',
    title: 'Fill Remaining Fields',
    description: 'Complete any manually required fields',
    status: 'pending',
    what: 'Fill any fields that require manual input or additional information.',
    why: 'Some AQAR fields cannot be auto-populated and require specific annual inputs.',
    deadline: 'Complete before generation',
  },
  {
    id: 'generate',
    title: 'Generate & Submit AQAR',
    description: 'Create PDF and submit to NAAC',
    status: 'pending',
    what: 'Generate the final AQAR PDF and submit it to the NAAC portal.',
    why: 'Timely submission is mandatory for maintaining accreditation status.',
    deadline: 'Submit by June 30 every year',
  },
];

export function AQARPage() {
  const navigate = useNavigate();
  const { institution } = useInstitutionStore();
  const [selectedYear, setSelectedYear] = useState('2023-24');
  const [aqarReports, setAqarReports] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  // Mock deadline - June 30 of current year
  const currentYear = new Date().getFullYear();
  const aqarDeadline = new Date(currentYear, 5, 30); // June 30

  useEffect(() => {
    const loadAQARs = async () => {
      if (!institution) return;
      const data = await demoApi.getAQARReports();
      setAqarReports(data);
    };
    loadAQARs();
  }, [institution]);

  const handleGenerateAQAR = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate generation progress
    for (let i = 0; i <= 100; i += 20) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setGenerationProgress(i);
    }
    
    const newAQAR = await demoApi.generateAQAR(institution?.id || '', selectedYear);
    setAqarReports([newAQAR, ...aqarReports]);
    setIsGenerating(false);
  };

  const currentAQAR = aqarReports.find(a => a.academic_year === selectedYear);
  const completionPercentage = currentAQAR?.data?.completion_percentage || 78;
  const completedSteps = aqarSteps.filter(s => s.status === 'complete').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AQAR Generator</h1>
          <p className="text-muted-foreground">
            Generate Annual Quality Assurance Reports for each academic year
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm px-3 py-1">
            <Calendar className="h-4 w-4 mr-2" />
            Due: June 30 annually
          </Badge>
          <HelpDrawer content={helpContent.aqar} />
        </div>
      </div>

      {/* Important Alert */}
      <Alert className="border-blue-200 bg-blue-50/50">
        <BookOpen className="h-5 w-5 text-blue-600" />
        <AlertTitle className="text-blue-800">About AQAR Submission</AlertTitle>
        <AlertDescription className="text-blue-700 space-y-2">
          <p><strong>What:</strong> The Annual Quality Assurance Report (AQAR) is a mandatory yearly submission to NAAC documenting your institution's quality assurance activities.</p>
          <p><strong>Why:</strong> AQAR demonstrates continuous quality improvement. Missing submissions can affect your accreditation status and grade.</p>
          <p><strong>Deadline:</strong> Must be submitted by June 30 every year. Late submissions may incur penalties.</p>
        </AlertDescription>
      </Alert>

      {/* Countdown Timer */}
      <CountdownTimer 
        targetDate={aqarDeadline} 
        title="Time Until AQAR Submission Deadline"
      />

      {/* Year Selection & Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Select Academic Year</p>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-40 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map(year => (
                      <SelectItem key={year} value={year}>{year}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completion</p>
                <div className="flex items-center gap-3 mt-1">
                  <Progress value={completionPercentage} className="w-24 h-2" />
                  <span className="font-bold">{completionPercentage}%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Steps Completed</p>
                <p className="text-2xl font-bold">{completedSteps}/4</p>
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
            AQAR Generation Steps
          </CardTitle>
          <CardDescription>
            Follow these steps to generate your Annual Quality Assurance Report
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aqarSteps.map((step, index) => {
              const Icon = step.status === 'complete' ? CheckCircle2 : 
                          step.status === 'in_progress' ? AlertTriangle : 
                          Clock;
              
              return (
                <div 
                  key={step.id}
                  className={cn(
                    "relative flex gap-4 p-4 rounded-lg border-2 transition-all",
                    step.status === 'complete' ? 'border-green-200 bg-green-50/50' :
                    step.status === 'in_progress' ? 'border-primary bg-primary/5' :
                    'border-muted bg-muted/30',
                    step.status === 'pending' && 'opacity-60'
                  )}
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
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="current">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">Current Year AQAR</TabsTrigger>
          <TabsTrigger value="history">Submission History</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          {/* Auto-populated Data Preview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                    Auto-Populated Data
                  </CardTitle>
                  <CardDescription>
                    Data imported from your existing records
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-green-500">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  85% Complete
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Basic Information</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Institution details, contact information</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Criteria 1: Curricular Aspects</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Course data, academic flexibility</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Criteria 2: Teaching-Learning</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Faculty data, student enrollment</p>
                </div>
                <div className="p-4 border rounded-lg bg-amber-50/50 border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <span className="font-medium">IQAC Activities</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Requires manual entry for {selectedYear}</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={() => navigate('/iqac')}>
                    Fill Now
                    <ArrowRight className="h-3 w-3 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generate Section - RBAC Protected */}
          <RBACGuard requiredPermission="generate_aqar">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Generate AQAR for {selectedYear}
                </CardTitle>
                <CardDescription>
                  Create the Annual Quality Assurance Report PDF
                </CardDescription>
              </CardHeader>
              <CardContent>
                {completionPercentage < 100 && (
                  <Alert className="mb-4 border-amber-200 bg-amber-50">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertTitle className="text-amber-800">Incomplete Data</AlertTitle>
                    <AlertDescription className="text-amber-700">
                      AQAR is only {completionPercentage}% complete. While you can generate it now, 
                      we recommend completing all fields for the best results.
                    </AlertDescription>
                  </Alert>
                )}

                {isGenerating ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="font-medium">Generating AQAR PDF...</span>
                    </div>
                    <Progress value={generationProgress} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      {generationProgress}% complete
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="verifyData" className="rounded" />
                      <label htmlFor="verifyData" className="text-sm">
                        I have verified all auto-populated data for accuracy
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="iqacApproved" className="rounded" />
                      <label htmlFor="iqacApproved" className="text-sm">
                        IQAC has reviewed and approved the report
                      </label>
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        onClick={handleGenerateAQAR}
                        className="flex-1"
                        size="lg"
                      >
                        <Download className="h-5 w-5 mr-2" />
                        Generate AQAR PDF
                      </Button>
                      <Button variant="outline" size="lg">
                        <Eye className="h-5 w-5 mr-2" />
                        Preview
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      This action requires "generate_aqar" permission. 
                      Only Principal and IQAC Coordinator can generate AQAR.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </RBACGuard>

          {/* Fallback for unauthorized users */}
          <RBACGuard 
            requiredPermission="generate_aqar" 
            showUnauthorizedMessage={false}
            fallback={
              <Card className="border-amber-200 bg-amber-50/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Award className="h-8 w-8 text-amber-600" />
                    <div>
                      <h4 className="font-semibold text-amber-800">AQAR Generation Restricted</h4>
                      <p className="text-sm text-amber-700 mt-1">
                        Only the Principal or IQAC Coordinator can generate the final AQAR. 
                        You can still view and edit data, but report generation requires elevated permissions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            }
          >
            <></>
          </RBACGuard>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                AQAR Submission History
              </CardTitle>
              <CardDescription>
                Previous years' AQAR submissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aqarReports.length > 0 ? (
                  aqarReports.map((aqar) => (
                    <div key={aqar.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-lg flex items-center justify-center",
                          aqar.submitted_to_naac ? "bg-green-100" : "bg-amber-100"
                        )}>
                          <FileText className={cn(
                            "h-6 w-6",
                            aqar.submitted_to_naac ? "text-green-600" : "text-amber-600"
                          )} />
                        </div>
                        <div>
                          <p className="font-medium">AQAR {aqar.academic_year}</p>
                          <p className="text-sm text-muted-foreground">
                            {aqar.submitted_to_naac 
                              ? `Submitted on ${new Date(aqar.submitted_at).toLocaleDateString()}`
                              : 'Not yet submitted'
                            }
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {aqar.submitted_to_naac ? (
                          <Badge variant="outline" className="text-green-500">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Submitted
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-amber-500">
                            <Clock className="h-3 w-3 mr-1" />
                            Draft
                          </Badge>
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        {aqar.submitted_to_naac && (
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View on NAAC
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No AQAR history available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
