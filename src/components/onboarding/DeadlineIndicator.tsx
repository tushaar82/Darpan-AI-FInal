import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Calendar,
  AlertTriangle,
  Timer,
  FileText,
  BookOpen,
  CalendarDays
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DeadlineInfo {
  id: string;
  title: string;
  deadline: Date;
  description: string;
  type: 'ssr' | 'aqar' | 'dvv' | 'document' | 'general';
  priority: 'low' | 'medium' | 'high' | 'critical';
  completed?: boolean;
}

interface DeadlineIndicatorProps {
  deadlines?: DeadlineInfo[];
  compact?: boolean;
  className?: string;
}

const mockDeadlines: DeadlineInfo[] = [
  {
    id: '1',
    title: 'SSR Submission',
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
    description: 'Final SSR submission to NAAC portal',
    type: 'ssr',
    priority: 'critical',
  },
  {
    id: '2',
    title: 'AQAR 2023-24',
    deadline: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), // 120 days
    description: 'Annual Quality Assurance Report submission',
    type: 'aqar',
    priority: 'high',
  },
  {
    id: '3',
    title: 'Document Verification',
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
    description: 'Complete pending document uploads',
    type: 'document',
    priority: 'high',
  },
];

export function DeadlineIndicator({ 
  deadlines = mockDeadlines, 
  compact = false,
  className 
}: DeadlineIndicatorProps) {
  const [timeLeft, setTimeLeft] = useState<Map<string, { days: number; hours: number; urgent: boolean }>>(new Map());

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const newTimeLeft = new Map<string, { days: number; hours: number; urgent: boolean }>();

      deadlines.forEach((deadline) => {
        if (deadline.completed) return;

        const diff = deadline.deadline.getTime() - now.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        newTimeLeft.set(deadline.id, {
          days,
          hours,
          urgent: days <= 7,
        });
      });

      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [deadlines]);

  if (compact) {
    const mostUrgent = deadlines
      .filter(d => !d.completed)
      .sort((a, b) => a.deadline.getTime() - b.deadline.getTime())[0];

    if (!mostUrgent) return null;

    const time = timeLeft.get(mostUrgent.id);
    if (!time) return null;

    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Clock className={cn("h-4 w-4", time.urgent ? "text-red-500" : "text-amber-500")} />
        <span className={cn("text-sm font-medium", time.urgent ? "text-red-600" : "text-amber-600")}>
          {time.days}d {time.hours}h
        </span>
      </div>
    );
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Timer className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Upcoming Deadlines</h3>
        </div>

        <div className="space-y-3">
          {deadlines
            .filter(d => !d.completed)
            .sort((a, b) => a.deadline.getTime() - b.deadline.getTime())
            .map((deadline) => {
              const time = timeLeft.get(deadline.id);
              if (!time) return null;

              return (
                <DeadlineItem 
                  key={deadline.id} 
                  deadline={deadline} 
                  timeLeft={time}
                />
              );
            })}
        </div>

        {deadlines.filter(d => d.completed).length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground mb-2">
              Completed ({deadlines.filter(d => d.completed).length})
            </p>
            {deadlines
              .filter(d => d.completed)
              .map((deadline) => (
                <div key={deadline.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>{deadline.title}</span>
                </div>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function DeadlineItem({ 
  deadline, 
  timeLeft 
}: { 
  deadline: DeadlineInfo; 
  timeLeft: { days: number; hours: number; urgent: boolean };
}) {
  const getIcon = () => {
    switch (deadline.type) {
      case 'ssr': return <BookOpen className="h-4 w-4" />;
      case 'aqar': return <CalendarDays className="h-4 w-4" />;
      case 'dvv': return <AlertTriangle className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const getPriorityColor = () => {
    if (timeLeft.urgent) return 'text-red-600 bg-red-50 border-red-200';
    if (deadline.priority === 'high') return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-blue-600 bg-blue-50 border-blue-200';
  };

  const getUrgencyBadge = () => {
    if (timeLeft.days < 0) return { label: 'Overdue', variant: 'destructive' as const };
    if (timeLeft.days <= 3) return { label: 'Critical', variant: 'destructive' as const };
    if (timeLeft.days <= 7) return { label: 'Urgent', variant: 'secondary' as const };
    if (timeLeft.days <= 30) return { label: 'Soon', variant: 'outline' as const };
    return null;
  };

  const urgencyBadge = getUrgencyBadge();

  return (
    <div className={cn(
      "p-3 rounded-lg border transition-colors",
      getPriorityColor()
    )}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{getIcon()}</div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm">{deadline.title}</p>
              {urgencyBadge && (
                <Badge variant={urgencyBadge.variant} className="text-[10px] px-1.5 py-0">
                  {urgencyBadge.label}
                </Badge>
              )}
            </div>
            <p className="text-xs opacity-80 mt-0.5">{deadline.description}</p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className={cn(
            "font-bold text-lg",
            timeLeft.urgent ? "text-red-600" : ""
          )}>
            {timeLeft.days}
          </p>
          <p className="text-xs opacity-70">days left</p>
        </div>
      </div>
      
      {/* Progress bar showing urgency */}
      <div className="mt-2">
        <div className="flex items-center justify-between text-xs mb-1">
          <span>Time remaining</span>
          <span>{timeLeft.days}d {timeLeft.hours}h</span>
        </div>
        <Progress 
          value={Math.max(0, Math.min(100, (timeLeft.days / 90) * 100))} 
          className={cn(
            "h-1.5",
            timeLeft.urgent ? "bg-red-200" : ""
          )}
        />
      </div>
    </div>
  );
}

/**
 * Countdown Timer Component for specific deadlines
 */
export function CountdownTimer({ 
  targetDate, 
  title,
  className 
}: { 
  targetDate: Date; 
  title?: string;
  className?: string;
}) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
      setIsUrgent(days <= 7);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className={cn(
        "p-4 text-white",
        isUrgent ? "bg-gradient-to-r from-red-500 to-red-600" : "bg-gradient-to-r from-blue-500 to-blue-600"
      )}>
        <div className="flex items-center gap-2">
          {isUrgent ? <AlertCircle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
          <h3 className="font-semibold">{title || 'Time Remaining'}</h3>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          <TimeUnit value={timeLeft.days} label="Days" isUrgent={isUrgent} />
          <TimeUnit value={timeLeft.hours} label="Hours" isUrgent={isUrgent} />
          <TimeUnit value={timeLeft.minutes} label="Minutes" isUrgent={isUrgent} />
          <TimeUnit value={timeLeft.seconds} label="Seconds" isUrgent={isUrgent} />
        </div>
      </CardContent>
    </Card>
  );
}

function TimeUnit({ 
  value, 
  label, 
  isUrgent 
}: { 
  value: number; 
  label: string; 
  isUrgent: boolean;
}) {
  return (
    <div className="space-y-1">
      <div className={cn(
        "text-2xl font-bold",
        isUrgent ? "text-red-600" : "text-primary"
      )}>
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-xs text-muted-foreground uppercase tracking-wide">{label}</div>
    </div>
  );
}
