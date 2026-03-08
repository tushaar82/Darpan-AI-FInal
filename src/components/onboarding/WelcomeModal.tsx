import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useAuthStore, useOnboardingStore } from '@/store';
import {
  Target,
  FileText,
  FolderOpen,
  Award,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Users,
  BarChart3,
} from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  what: string;
  why: string;
  deadline: string;
  action: string;
  path: string;
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Darpan AI!',
    description: 'Your complete NAAC accreditation companion',
    icon: Sparkles,
    what: 'Complete your NAAC accreditation journey from start to finish with AI assistance.',
    why: 'Darpan AI automates report generation, tracks deadlines, and ensures you achieve the best possible grade.',
    deadline: 'Start immediately',
    action: 'Begin Setup',
    path: '/dashboard',
  },
  {
    id: 'documents',
    title: 'Step 1: Upload Documents',
    description: 'Build your evidence repository',
    icon: FolderOpen,
    what: 'Upload all supporting documents, certificates, and evidence files required for NAAC accreditation.',
    why: 'Complete documentation is mandatory. Missing evidence is the #1 reason for grade reduction.',
    deadline: 'Complete within 2 weeks of starting',
    action: 'Go to Document Vault',
    path: '/documents',
  },
  {
    id: 'criteria',
    title: 'Step 2: Fill Criteria Data',
    description: 'Enter data for all 7 criteria',
    icon: BarChart3,
    what: 'Enter quantitative metrics and review AI-generated narratives for all 7 NAAC criteria.',
    why: 'Your CGPA score directly depends on accurate data entry across all 117 metrics.',
    deadline: 'Ongoing - keep updated quarterly',
    action: 'Start Data Entry',
    path: '/criteria',
  },
  {
    id: 'ssr',
    title: 'Step 3: Generate SSR',
    description: 'Create your Self Study Report',
    icon: FileText,
    what: 'Generate the comprehensive Self Study Report (SSR) that NAAC will evaluate.',
    why: 'SSR is your official submission to NAAC. A well-prepared SSR can significantly improve your grade.',
    deadline: 'Before submission window closes (check dashboard)',
    action: 'Generate SSR',
    path: '/ssr',
  },
  {
    id: 'aqar',
    title: 'Step 4: Annual Reports (AQAR)',
    description: 'Maintain yearly compliance',
    icon: Calendar,
    what: 'Generate Annual Quality Assurance Reports for each academic year.',
    why: 'AQARs are mandatory for Cycle 2 onwards. They demonstrate continuous quality improvement.',
    deadline: 'Submit annually by June 30',
    action: 'View AQARs',
    path: '/aqar',
  },
  {
    id: 'ready',
    title: 'You\'re All Set!',
    description: 'Track your progress from the dashboard',
    icon: Award,
    what: 'Monitor your CGPA, track tasks, and prepare for the peer team visit.',
    why: 'Regular monitoring ensures you stay on track and meet all deadlines.',
    deadline: 'Continuous monitoring',
    action: 'Go to Dashboard',
    path: '/dashboard',
  },
];

export function WelcomeModal() {
  const { user } = useAuthStore();
  const { hasSeenWelcome, setHasSeenWelcome, currentStep, setCurrentStep } = useOnboardingStore();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (user && !hasSeenWelcome) {
      setIsOpen(true);
    }
  }, [user, hasSeenWelcome]);

  const currentStepData = onboardingSteps[step];
  const Icon = currentStepData.icon;
  const progress = ((step + 1) / onboardingSteps.length) * 100;

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1);
      setCurrentStep(step + 1);
    } else {
      handleClose();
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
      setCurrentStep(step - 1);
    }
  };

  const handleClose = () => {
    setHasSeenWelcome(true);
    setIsOpen(false);
  };

  const handleSkip = () => {
    setHasSeenWelcome(true);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              {currentStepData.title}
            </DialogTitle>
          </div>
          <DialogDescription className="text-lg mt-2">
            {currentStepData.description}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Step {step + 1} of {onboardingSteps.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <div className="mt-6 space-y-4">
          {/* What Section */}
          <Card className="p-4 border-l-4 border-l-blue-500">
            <div className="flex items-start gap-3">
              <Target className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm text-blue-600 mb-1">What to do</h4>
                <p className="text-sm text-muted-foreground">{currentStepData.what}</p>
              </div>
            </div>
          </Card>

          {/* Why Section */}
          <Card className="p-4 border-l-4 border-l-green-500">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm text-green-600 mb-1">Why it matters</h4>
                <p className="text-sm text-muted-foreground">{currentStepData.why}</p>
              </div>
            </div>
          </Card>

          {/* Deadline Section */}
          <Card className="p-4 border-l-4 border-l-amber-500">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-sm text-amber-600 mb-1">Deadline</h4>
                <p className="text-sm text-muted-foreground">{currentStepData.deadline}</p>
              </div>
            </div>
          </Card>

          {/* Quick Stats for Welcome Step */}
          {step === 0 && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              <Card className="p-3 text-center">
                <div className="text-2xl font-bold text-primary">7</div>
                <div className="text-xs text-muted-foreground">NAAC Criteria</div>
              </Card>
              <Card className="p-3 text-center">
                <div className="text-2xl font-bold text-primary">117</div>
                <div className="text-xs text-muted-foreground">Metrics to Fill</div>
              </Card>
              <Card className="p-3 text-center">
                <div className="text-2xl font-bold text-primary">A++</div>
                <div className="text-xs text-muted-foreground">Target Grade</div>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="flex items-center gap-2">
            {step > 0 ? (
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
            ) : (
              <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
                Skip Tour
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={handleNext} className="gap-2">
              {step === onboardingSteps.length - 1 ? (
                <>
                  Get Started
                  <CheckCircle2 className="h-4 w-4" />
                </>
              ) : (
                <>
                  Next Step
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {onboardingSteps.map((_, index) => (
            <button
              key={index}
              onClick={() => setStep(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === step
                  ? 'bg-primary w-6'
                  : index < step
                  ? 'bg-primary/60'
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function GettingStartedCard() {
  const navigate = (path: string) => {
    window.location.href = path;
  };

  const steps = [
    {
      id: 'upload',
      title: 'Upload Documents',
      description: 'Start by uploading required documents',
      icon: FolderOpen,
      path: '/documents',
      color: 'blue',
    },
    {
      id: 'criteria',
      title: 'Fill Criteria Data',
      description: 'Enter data for all 7 NAAC criteria',
      icon: BarChart3,
      path: '/criteria',
      color: 'green',
    },
    {
      id: 'ssr',
      title: 'Generate SSR',
      description: 'Create your Self Study Report',
      icon: FileText,
      path: '/ssr',
      color: 'purple',
    },
  ];

  return (
    <div className="space-y-3">
      {steps.map((step) => {
        const Icon = step.icon;
        const colorClasses: Record<string, string> = {
          blue: 'bg-blue-500/10 text-blue-600 border-blue-200',
          green: 'bg-green-500/10 text-green-600 border-green-200',
          purple: 'bg-purple-500/10 text-purple-600 border-purple-200',
        };

        return (
          <Card
            key={step.id}
            className="p-4 cursor-pointer hover:shadow-md transition-shadow border-l-4"
            style={{ borderLeftColor: step.color === 'blue' ? '#3b82f6' : step.color === 'green' ? '#22c55e' : '#a855f7' }}
            onClick={() => navigate(step.path)}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[step.color]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </Card>
        );
      })}
    </div>
  );
}
