import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { demoApi, helpContent, demoCriteria } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { 
  Calculator, 
  Sparkles, 
  CheckCircle2, 
  Upload, 
  Save,
  ArrowRight,
  BookOpen
} from 'lucide-react';

const academicYears = ['2019-20', '2020-21', '2021-22', '2022-23', '2023-24'];

export function CriteriaPage() {
  const [selectedCriterion, setSelectedCriterion] = useState(1);
  const [selectedKI, setSelectedKI] = useState('');
  const [selectedYear, setSelectedYear] = useState('2023-24');
  const [criteria] = useState(demoCriteria);
  const [isGenerating, setIsGenerating] = useState(false);

  const currentCriterion = criteria.find(c => c.id === selectedCriterion);
  const keyIndicators = currentCriterion?.keyIndicators || [];

  useEffect(() => {
    if (keyIndicators.length > 0 && !selectedKI) {
      setSelectedKI(keyIndicators[0].id);
    }
  }, [selectedCriterion, keyIndicators, selectedKI]);

  const handleGenerateNarrative = async (metricId: string) => {
    setIsGenerating(true);
    try {
      await demoApi.generateNarrative(metricId);
    } finally {
      setIsGenerating(false);
    }
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-500';
    if (percentage >= 60) return 'text-blue-500';
    if (percentage >= 40) return 'text-amber-500';
    return 'text-red-500';
  };

  const renderQuantitativeMetric = (metric: any) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium">{metric.name}</h4>
          <p className="text-sm text-muted-foreground">{metric.description}</p>
        </div>
        <Badge variant="outline">
          <Calculator className="h-3 w-3 mr-1" />
          Quantitative
        </Badge>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {academicYears.map((year) => (
          <div key={year} className="space-y-1">
            <Label className="text-xs">{year}</Label>
            <Input 
              type="number" 
              placeholder="0" 
              className="text-sm"
              defaultValue={year === '2023-24' ? '75' : ''}
            />
          </div>
        ))}
      </div>

      {metric.formula && (
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Formula: {metric.formula}</p>
          <div className="flex items-center gap-4">
            <div>
              <span className="text-sm text-muted-foreground">5-year average: </span>
              <span className="font-medium">91.2%</span>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Score: </span>
              <span className={`font-medium ${getScoreColor(91)}`}>18.2/20</span>
            </div>
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label className="text-sm font-medium">Supporting Evidence Required</Label>
        <div className="flex flex-wrap gap-2">
          {metric.evidenceRequired.map((evidence: string, idx: number) => (
            <Badge key={idx} variant="secondary" className="text-xs">
              {evidence}
            </Badge>
          ))}
        </div>
        <Button variant="outline" size="sm" className="mt-2">
          <Upload className="h-4 w-4 mr-2" />
          Upload Evidence
        </Button>
      </div>
    </div>
  );

  const renderQualitativeMetric = (metric: any) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium">{metric.name}</h4>
          <p className="text-sm text-muted-foreground">{metric.description}</p>
        </div>
        <Badge variant="outline">
          <BookOpen className="h-3 w-3 mr-1" />
          Qualitative
        </Badge>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-medium">AI Draft Available</span>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleGenerateNarrative(metric.id)}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating...' : 'Regenerate'}
            </Button>
            <Button size="sm">Approve</Button>
          </div>
        </div>

        <div className="border rounded-lg p-4 bg-muted/30">
          <p className="text-sm leading-relaxed">
            The institution has established a robust and transparent internal assessment mechanism 
            that ensures continuous evaluation of student performance...
          </p>
          <div className="flex items-center justify-between mt-3 pt-3 border-t">
            <span className="text-xs text-muted-foreground">Word count: 1,247 / 1,500</span>
            <Badge variant="outline" className="text-xs">AI Generated</Badge>
          </div>
        </div>

        <Textarea 
          placeholder="Edit the AI-generated narrative or write your own..."
          className="min-h-[200px]"
          defaultValue="The institution has established a robust and transparent internal assessment mechanism..."
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Supporting Evidence Required</Label>
        <div className="flex flex-wrap gap-2">
          {metric.evidenceRequired.map((evidence: string, idx: number) => (
            <Badge key={idx} variant="secondary" className="text-xs">
              {evidence}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Criteria Data Entry</h1>
          <p className="text-muted-foreground">
            Enter data for all 7 NAAC criteria and their metrics
          </p>
        </div>
        <HelpDrawer content={helpContent.criteria} />
      </div>

      {/* Criterion Selection */}
      <div className="grid grid-cols-7 gap-2">
        {criteria.map((criterion) => (
          <Button
            key={criterion.id}
            variant={selectedCriterion === criterion.id ? 'default' : 'outline'}
            className="flex-col h-auto py-3 px-2"
            onClick={() => {
              setSelectedCriterion(criterion.id);
              setSelectedKI('');
            }}
          >
            <span className="text-lg font-bold">C{criterion.id}</span>
            <span className="text-[10px] truncate w-full">{criterion.weightage} pts</span>
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Criterion {selectedCriterion}: {currentCriterion?.name}</CardTitle>
              <CardDescription>Weightage: {currentCriterion?.weightage} points</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Current Score</p>
                <p className="text-2xl font-bold">
                  {currentCriterion?.id === 1 ? '90' : 
                   currentCriterion?.id === 2 ? '280' :
                   currentCriterion?.id === 3 ? '98' :
                   currentCriterion?.id === 4 ? '75' :
                   currentCriterion?.id === 5 ? '105' :
                   currentCriterion?.id === 6 ? '85' : '88'}
                  <span className="text-muted-foreground text-lg">/{currentCriterion?.weightage}</span>
                </p>
              </div>
              <Progress 
                value={currentCriterion?.id === 1 ? 90 : 
                       currentCriterion?.id === 2 ? 80 :
                       currentCriterion?.id === 3 ? 82 :
                       currentCriterion?.id === 4 ? 75 :
                       currentCriterion?.id === 5 ? 81 :
                       currentCriterion?.id === 6 ? 85 : 88} 
                className="w-24 h-2"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedKI} onValueChange={setSelectedKI}>
            <ScrollArea className="w-full">
              <TabsList className="w-full justify-start">
                {keyIndicators.map((ki) => (
                  <TabsTrigger key={ki.id} value={ki.id} className="text-sm">
                    KI {ki.id}
                  </TabsTrigger>
                ))}
              </TabsList>
            </ScrollArea>

            {keyIndicators.map((ki) => (
              <TabsContent key={ki.id} value={ki.id} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">{ki.name}</h3>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {academicYears.map(year => (
                        <SelectItem key={year} value={year}>{year}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-8">
                  {ki.metrics.map((metric, index) => (
                    <div key={metric.id}>
                      {index > 0 && <div className="my-6 border-t" />}
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="outline" className="text-xs">Metric {metric.id}</Badge>
                      </div>
                      {metric.type === 'quantitative' 
                        ? renderQuantitativeMetric(metric)
                        : renderQualitativeMetric(metric)
                      }
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline">
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button>
                    Submit for Review
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
