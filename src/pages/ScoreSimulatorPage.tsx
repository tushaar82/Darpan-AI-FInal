import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDashboardStore } from '@/store';
import { helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { 
  Target, 
  Award, 
  Zap,
  Calculator,
  ArrowRight,
  Lightbulb,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const gradeRanges = [
  { grade: 'A++', min: 3.76, max: 4.00, color: '#22c55e' },
  { grade: 'A+', min: 3.51, max: 3.75, color: '#3b82f6' },
  { grade: 'A', min: 3.26, max: 3.50, color: '#6366f1' },
  { grade: 'B++', min: 3.01, max: 3.25, color: '#f59e0b' },
  { grade: 'B+', min: 2.76, max: 3.00, color: '#f97316' },
  { grade: 'B', min: 2.51, max: 2.75, color: '#ef4444' },
];

export function ScoreSimulatorPage() {
  const { cgpaSimulation, criterionProgress } = useDashboardStore();
  const [whatIfValues, setWhatIfValues] = useState<Record<number, number>>({});
  const [projectedCGPA, setProjectedCGPA] = useState(3.67);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (cgpaSimulation) {
      setProjectedCGPA(cgpaSimulation.projectedCGPA);
    }
  }, [cgpaSimulation]);

  const handleWhatIfChange = (criterionId: number, value: number) => {
    setWhatIfValues(prev => ({ ...prev, [criterionId]: value }));
    
    // Recalculate projected CGPA
    const totalWeight = 1000;
    let totalScore = 0;
    
    criterionProgress.forEach(c => {
      const adjustedScore = whatIfValues[c.criterionId] || c.currentScore;
      totalScore += adjustedScore;
    });
    
    const newCGPA = (totalScore / totalWeight) * 4;
    setProjectedCGPA(Math.min(newCGPA, 4.00));
  };

  const getGradeFromCGPA = (cgpa: number) => {
    for (const grade of gradeRanges) {
      if (cgpa >= grade.min && cgpa <= grade.max) {
        return grade.grade;
      }
    }
    return 'C';
  };

  const getGradeColor = (cgpa: number) => {
    for (const grade of gradeRanges) {
      if (cgpa >= grade.min && cgpa <= grade.max) {
        return grade.color;
      }
    }
    return '#ef4444';
  };

  const chartData = criterionProgress.map(c => ({
    name: `C${c.criterionId}`,
    current: c.currentScore,
    max: c.maxScore,
    percentage: c.percentage,
    fullName: c.name
  }));

  const currentGrade = getGradeFromCGPA(projectedCGPA);
  const targetCGPA = 3.76; // A++
  const pointsToTarget = Math.max(0, targetCGPA - projectedCGPA);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">CGPA Score Simulator</h1>
          <p className="text-muted-foreground">
            Track your projected NAAC grade and explore improvement scenarios
          </p>
        </div>
        <HelpDrawer content={helpContent.score_simulator} />
      </div>

      {/* Main CGPA Display */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-muted-foreground">Projected CGPA</p>
                <div className="flex items-baseline gap-3">
                  <p className="text-6xl font-bold" style={{ color: getGradeColor(projectedCGPA) }}>
                    {projectedCGPA.toFixed(2)}
                  </p>
                  <Badge 
                    variant="outline" 
                    className="text-lg px-3 py-1"
                    style={{ borderColor: getGradeColor(projectedCGPA), color: getGradeColor(projectedCGPA) }}
                  >
                    <Award className="h-4 w-4 mr-1" />
                    {currentGrade} Grade
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Range: {gradeRanges.find(g => g.grade === currentGrade)?.min} - {gradeRanges.find(g => g.grade === currentGrade)?.max}
                </p>
              </div>
              
              <div className="text-right space-y-2">
                <p className="text-muted-foreground">Target Grade</p>
                <Badge className="text-lg px-3 py-1 bg-green-500">
                  <Target className="h-4 w-4 mr-1" />
                  A++
                </Badge>
                {pointsToTarget > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Need {pointsToTarget.toFixed(2)} more CGPA
                  </p>
                )}
              </div>
            </div>

            {/* Grade Progress Bar */}
            <div className="mt-8">
              <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                {gradeRanges.map((grade) => {
                  const width = ((grade.max - grade.min) / 4) * 100;
                  return (
                    <div
                      key={grade.grade}
                      className="absolute h-full"
                      style={{
                        left: `${(grade.min / 4) * 100}%`,
                        width: `${width}%`,
                        backgroundColor: grade.color,
                        opacity: 0.3
                      }}
                    />
                  );
                })}
                <div 
                  className="absolute top-0 w-1 h-full bg-foreground z-10"
                  style={{ left: `${(projectedCGPA / 4) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>0.00</span>
                <span>1.00</span>
                <span>2.00</span>
                <span>3.00</span>
                <span>4.00</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Calculator className="h-4 w-4 mr-2" />
              Calculate Scores
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Target className="h-4 w-4 mr-2" />
              View Trends
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Award className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="whatif">What-If Scenarios</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Criterion Breakdown Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Criterion-wise Score Breakdown</CardTitle>
              <CardDescription>
                Current scores across all 7 NAAC criteria
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-background border rounded-lg p-3 shadow-lg">
                              <p className="font-medium">{data.fullName}</p>
                              <p className="text-sm text-muted-foreground">
                                Score: {data.current}/{data.max}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {data.percentage}% complete
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="current" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.percentage >= 80 ? '#22c55e' : entry.percentage >= 60 ? '#3b82f6' : '#f59e0b'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Criterion Progress Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criterionProgress.map((criterion) => (
                  <div key={criterion.criterionId} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">C{criterion.criterionId}:</span>
                        <span>{criterion.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">
                          {criterion.currentScore}/{criterion.maxScore} points
                        </span>
                        <span className={`font-medium w-16 text-right ${
                          criterion.percentage >= 80 ? 'text-green-500' : 
                          criterion.percentage >= 60 ? 'text-blue-500' : 'text-amber-500'
                        }`}>
                          GPA: {(criterion.percentage / 25).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <Progress value={criterion.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whatif" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                What-If Scenario Builder
              </CardTitle>
              <CardDescription>
                Adjust criterion scores to see how they affect your overall CGPA
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {criterionProgress.map((criterion) => (
                  <div key={criterion.criterionId} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">
                          C{criterion.criterionId}: {criterion.name}
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Weightage: {criterion.weightage} points
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Input
                          type="number"
                          value={whatIfValues[criterion.criterionId] || criterion.currentScore}
                          onChange={(e) => handleWhatIfChange(criterion.criterionId, parseInt(e.target.value) || 0)}
                          className="w-20 text-right"
                          min={0}
                          max={criterion.maxScore}
                        />
                        <span className="text-muted-foreground w-12">
                          / {criterion.maxScore}
                        </span>
                      </div>
                    </div>
                    <Slider
                      value={[whatIfValues[criterion.criterionId] || criterion.currentScore]}
                      onValueChange={([value]) => handleWhatIfChange(criterion.criterionId, value)}
                      max={criterion.maxScore}
                      step={1}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                AI Recommendations to Improve Your Grade
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cgpaSimulation?.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">{index + 1}</span>
                    </div>
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
                
                <div className="mt-6 p-4 border border-amber-200 bg-amber-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-amber-900">Priority Action Required</p>
                      <p className="text-sm text-amber-700 mt-1">
                        Criterion 4 (Infrastructure) has the lowest score at 75%. 
                        Improving this criterion can add up to 0.15 points to your CGPA.
                      </p>
                      <Button variant="outline" className="mt-3 border-amber-300">
                        View Criterion 4
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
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
