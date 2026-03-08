import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Target,
  BarChart3,
  BookOpen,
  Calendar,
  Lock,
  FolderOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { useOnboardingStore, useRBAC } from '@/store';

interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  steps: RoadmapStep[];
  estimatedDays: number;
  dependsOn?: string[];
}

interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  path: string;
  estimatedHours: number;
  requiredRole?: string[];
  what: string;
  why: string;
  deadline: string;
}

const implementationPhases: RoadmapPhase[] = [
  {
    id: 'phase1',
    title: 'Foundation Setup',
    description: 'Complete basic setup and document upload',
    icon: FolderOpen,
    estimatedDays: 14,
    steps: [
      {
        id: 'upload_documents',
        title: 'Upload Core Documents',
        description: 'Upload affiliation letters, AISHE certificate, UGC recognition',
        path: '/documents',
        estimatedHours: 4,
        what: 'Upload all mandatory institutional documents including affiliation letters, AISHE certificate, UGC 2f/12b certificates.',
        why: 'These documents are prerequisites for NAAC eligibility. Without them, you cannot proceed to SSR generation.',
        deadline: 'Complete within 3 days of starting',
      },
      {
        id: 'verify_profile',
        title: 'Verify Institutional Profile',
        description: 'Confirm all 22 mandatory NAAC profile fields',
        path: '/dashboard',
        estimatedHours: 2,
        what: 'Review and verify all institutional profile data including basic information, contact details, and recognition status.',
        why: 'Profile accuracy is critical. Errors here can delay your accreditation process or lead to rejection.',
        deadline: 'Complete within 5 days',
      },
    ],
  },
  {
    id: 'phase2',
    title: 'Criteria Data Entry',
    description: 'Fill all 7 NAAC criteria with quantitative and qualitative data',
    icon: BarChart3,
    estimatedDays: 45,
    dependsOn: ['phase1'],
    steps: [
      {
        id: 'criterion_1',
        title: 'Criterion 1: Curricular Aspects',
        description: 'Curriculum design, academic flexibility, and program outcomes',
        path: '/criteria?c=1',
        estimatedHours: 8,
        what: 'Enter data about curriculum planning, NEP 2020 implementation, and program outcome achievements.',
        why: 'Criterion 1 establishes your academic quality foundation. Good scores here set the tone for overall assessment.',
        deadline: 'Complete within 2 weeks',
      },
      {
        id: 'criterion_2',
        title: 'Criterion 2: Teaching-Learning & Evaluation (HIGH PRIORITY)',
        description: 'Faculty profile, student enrollment, evaluation processes',
        path: '/criteria?c=2',
        estimatedHours: 16,
        what: 'Enter comprehensive faculty data, student enrollment statistics, and evaluation methodology details.',
        why: 'This criterion has the highest weightage (350 points). Performance here significantly impacts your CGPA.',
        deadline: 'PRIORITY: Complete within 3 weeks',
      },
      {
        id: 'criterion_3',
        title: 'Criterion 3: Research & Innovation',
        description: 'Research funding, publications, patents, and extension activities',
        path: '/criteria?c=3',
        estimatedHours: 12,
        what: 'Document research grants received, publications in Scopus/WoS journals, patents filed, and consultancy work.',
        why: 'Research output demonstrates institutional excellence. Strong performance here differentiates top-tier institutions.',
        deadline: 'Complete within 4 weeks',
      },
      {
        id: 'criterion_4',
        title: 'Criterion 4: Infrastructure',
        description: 'Physical facilities, IT infrastructure, library resources',
        path: '/criteria?c=4',
        estimatedHours: 6,
        what: 'Document all physical infrastructure, IT equipment, library resources, and maintenance records.',
        why: 'Infrastructure supports quality education. This is often the easiest criterion to score well on.',
        deadline: 'Complete within 5 weeks',
      },
      {
        id: 'criterion_5',
        title: 'Criterion 5: Student Support & Progression',
        description: 'Scholarships, placements, student activities',
        path: '/criteria?c=5',
        estimatedHours: 8,
        what: 'Enter data on scholarships, placement statistics, higher education progression, and student activities.',
        why: 'Student outcomes are key indicators of institutional effectiveness. Strong placement records boost scores.',
        deadline: 'Complete within 6 weeks',
      },
      {
        id: 'criterion_6',
        title: 'Criterion 6: Governance & Management',
        description: 'Leadership, financial management, administrative processes',
        path: '/criteria?c=6',
        estimatedHours: 6,
        what: 'Document governance structures, financial audits, and administrative efficiency metrics.',
        why: 'Good governance ensures sustainable quality. Proper documentation of financial audits is crucial.',
        deadline: 'Complete within 7 weeks',
      },
      {
        id: 'criterion_7',
        title: 'Criterion 7: Institutional Values & Best Practices',
        description: 'Gender equity, environmental consciousness, best practices',
        path: '/criteria?c=7',
        estimatedHours: 4,
        what: 'Document gender equity initiatives, environmental practices, and institutional best practices.',
        why: 'This criterion reflects your institutional ethos. Strong values demonstrate holistic education approach.',
        deadline: 'Complete within 8 weeks',
      },
    ],
  },
  {
    id: 'phase3',
    title: 'Report Generation',
    description: 'Generate SSR and prepare for submission',
    icon: BookOpen,
    estimatedDays: 14,
    dependsOn: ['phase1', 'phase2'],
    steps: [
      {
        id: 'review_narratives',
        title: 'Review AI-Generated Narratives',
        description: 'Verify and approve qualitative metric narratives',
        path: '/ssr',
        estimatedHours: 8,
        what: 'Review AI-drafted narratives for all qualitative metrics. Edit for accuracy and institutional context.',
        why: 'Well-written narratives strengthen your SSR. Generic or inaccurate narratives reduce your scores.',
        deadline: 'Complete 2 weeks before submission',
      },
      {
        id: 'generate_ssr',
        title: 'Generate Final SSR',
        description: 'Compile and download the complete SSR PDF',
        path: '/ssr',
        estimatedHours: 2,
        requiredRole: ['principal', 'iqac_coordinator'],
        what: 'Generate the final Self Study Report PDF containing all criteria data, narratives, and annexures.',
        why: 'SSR is your official submission to NAAC. Ensure all data is accurate before generating.',
        deadline: 'Final deadline: Check your dashboard',
      },
      {
        id: 'dvv_prep',
        title: 'Prepare for DVV',
        description: 'Organize documents for Data Validation & Verification',
        path: '/dvv',
        estimatedHours: 4,
        what: 'Organize all supporting documents and prepare responses for potential DVV queries.',
        why: 'DVV can identify discrepancies. Being prepared helps you respond quickly and accurately.',
        deadline: 'Ongoing preparation',
      },
    ],
  },
  {
    id: 'phase4',
    title: 'Annual Compliance',
    description: 'Maintain AQAR submissions for ongoing compliance',
    icon: Calendar,
    estimatedDays: 7,
    dependsOn: ['phase1'],
    steps: [
      {
        id: 'generate_aqar',
        title: 'Generate Annual AQAR',
        description: 'Create Annual Quality Assurance Report',
        path: '/aqar',
        estimatedHours: 3,
        requiredRole: ['principal', 'iqac_coordinator'],
        what: 'Generate the Annual Quality Assurance Report for the academic year using auto-populated data.',
        why: 'AQAR submission is mandatory for Cycle 2 onwards. Missing submissions can affect your accreditation status.',
        deadline: 'Submit by June 30 every year',
      },
      {
        id: 'iqac_meetings',
        title: 'Conduct IQAC Meetings',
        description: 'Regular quality assurance cell meetings',
        path: '/iqac',
        estimatedHours: 2,
        what: 'Schedule and conduct regular IQAC meetings to review quality initiatives and action items.',
        why: 'Regular IQAC meetings demonstrate institutional commitment to continuous quality improvement.',
        deadline: 'Minimum 4 meetings per year',
      },
    ],
  },
];

export function ImplementationRoadmap() {
  const navigate = useNavigate();
  const { completedSteps } = useOnboardingStore();
  const rbac = useRBAC();

  const isStepCompleted = (stepId: string) => completedSteps.includes(stepId);
  const isPhaseUnlocked = (phase: RoadmapPhase) => {
    if (!phase.dependsOn || phase.dependsOn.length === 0) return true;
    return phase.dependsOn.every(depPhaseId => {
      const depPhase = implementationPhases.find(p => p.id === depPhaseId);
      if (!depPhase) return true;
      return depPhase.steps.every(step => isStepCompleted(step.id));
    });
  };

  const completedStepsCount = completedSteps.length;
  const totalStepsCount = implementationPhases.reduce((acc, p) => acc + p.steps.length, 0);
  const overallProgress = (completedStepsCount / totalStepsCount) * 100;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Implementation Roadmap
            </CardTitle>
            <CardDescription>
              Follow this guided path to complete your NAAC accreditation
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-lg px-3 py-1">
            {completedStepsCount}/{totalStepsCount} Steps
          </Badge>
        </div>
        <Progress value={overallProgress} className="mt-4 h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        {implementationPhases.map((phase, phaseIndex) => {
          const Icon = phase.icon;
          const isUnlocked = isPhaseUnlocked(phase);
          const phaseProgress = phase.steps.filter(s => isStepCompleted(s.id)).length;
          const phasePercentage = (phaseProgress / phase.steps.length) * 100;

          return (
            <div 
              key={phase.id} 
              className={cn(
                "border rounded-lg p-4 transition-all",
                isUnlocked ? "border-border" : "border-dashed border-muted bg-muted/30"
              )}
            >
              {/* Phase Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                  isUnlocked ? "bg-primary/10" : "bg-muted"
                )}>
                  {isUnlocked ? (
                    <Icon className="h-6 w-6 text-primary" />
                  ) : (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{phase.title}</h3>
                    {!isUnlocked && (
                      <Badge variant="secondary" className="text-xs">
                        <Lock className="h-3 w-3 mr-1" />
                        Locked
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{phase.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      ~{phase.estimatedDays} days
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      {phaseProgress}/{phase.steps.length} completed
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">{Math.round(phasePercentage)}%</span>
                </div>
              </div>

              {/* Phase Progress */}
              <Progress value={phasePercentage} className="h-1.5 mb-4" />

              {/* Steps */}
              {isUnlocked && (
                <div className="space-y-2">
                  {phase.steps.map((step) => {
                    const completed = isStepCompleted(step.id);
                    const canAccess = !step.requiredRole || step.requiredRole.includes(rbac.role || '');

                    return (
                      <div
                        key={step.id}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg border transition-all",
                          completed 
                            ? "bg-green-50 border-green-200" 
                            : canAccess
                            ? "bg-card border-border hover:border-primary/50 cursor-pointer"
                            : "bg-muted/50 border-muted opacity-60"
                        )}
                        onClick={() => canAccess && navigate(step.path)}
                      >
                        <div className="mt-0.5">
                          {completed ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          ) : canAccess ? (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <Lock className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={cn(
                              "font-medium",
                              completed && "text-green-700 line-through"
                            )}>
                              {step.title}
                            </p>
                            {step.requiredRole && !canAccess && (
                              <Badge variant="outline" className="text-[10px]">
                                {step.requiredRole.join('/')}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                          
                          {/* What/Why/Deadline for incomplete steps */}
                          {!completed && canAccess && (
                            <div className="mt-2 space-y-1 text-xs">
                              <p className="text-blue-600">
                                <span className="font-medium">What:</span> {step.what}
                              </p>
                              <p className="text-green-600">
                                <span className="font-medium">Why:</span> {step.why}
                              </p>
                              <p className="text-amber-600">
                                <span className="font-medium">Deadline:</span> {step.deadline}
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-xs text-muted-foreground">
                            ~{step.estimatedHours}h
                          </span>
                          {canAccess && !completed && (
                            <ArrowRight className="h-4 w-4 text-muted-foreground mt-1 ml-auto" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
