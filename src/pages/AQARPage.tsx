import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useInstitutionStore } from '@/store';
import { demoApi, helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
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
  Eye
} from 'lucide-react';

const academicYears = ['2023-24', '2022-23', '2021-22', '2020-21', '2019-20'];

export function AQARPage() {
  const { institution } = useInstitutionStore();
  const [selectedYear, setSelectedYear] = useState('2023-24');
  const [aqarReports, setAqarReports] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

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
        <HelpDrawer content={helpContent.aqar} />
      </div>

      {/* Year Selection */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Select Academic Year</p>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-48 mt-1">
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
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Completion</p>
              <div className="flex items-center gap-3">
                <Progress value={completionPercentage} className="w-32 h-2" />
                <span className="font-medium">{completionPercentage}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="generate">
        <TabsList>
          <TabsTrigger value="generate">Generate AQAR</TabsTrigger>
          <TabsTrigger value="history">AQAR History</TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-6">
          {/* Auto-population Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Auto-Populated Data
              </CardTitle>
              <CardDescription>
                {completionPercentage}% of fields are auto-populated from existing data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { label: 'Criterion 1-2 Data', status: 'complete', count: '24/24 fields' },
                  { label: 'Criterion 3-4 Data', status: 'complete', count: '18/18 fields' },
                  { label: 'Criterion 5-7 Data', status: 'partial', count: '15/20 fields' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.count}</p>
                    </div>
                    <Badge variant={item.status === 'complete' ? 'outline' : 'secondary'} className={item.status === 'complete' ? 'text-green-500' : ''}>
                      {item.status === 'complete' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                      {item.status === 'complete' ? 'Complete' : 'Partial'}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900">Remaining Fields</p>
                    <p className="text-sm text-amber-700 mt-1">
                      5 fields need to be filled manually for {selectedYear}. 
                      These include new initiatives and special achievements.
                    </p>
                    <Button variant="outline" size="sm" className="mt-3 border-amber-300">
                      Fill Remaining Fields
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generate Section */}
          <Card>
            <CardHeader>
              <CardTitle>Generate AQAR PDF</CardTitle>
              <CardDescription>
                AI will draft narrative sections and compile the complete AQAR
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    <span className="font-medium">Generating AQAR...</span>
                  </div>
                  <Progress value={generationProgress} className="h-2" />
                  <p className="text-sm text-muted-foreground">
                    {generationProgress < 30 && 'Compiling quantitative data...'}
                    {generationProgress >= 30 && generationProgress < 60 && 'Drafting narrative sections with AI...'}
                    {generationProgress >= 60 && generationProgress < 90 && 'Formatting and generating PDF...'}
                    {generationProgress >= 90 && 'Finalizing...'}
                  </p>
                </div>
              ) : currentAQAR?.submitted_to_naac ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="h-12 w-12 mx-auto text-green-500 mb-4" />
                  <p className="text-lg font-medium">AQAR Submitted</p>
                  <p className="text-muted-foreground">
                    This AQAR has been submitted to NAAC on {new Date(currentAQAR.submitted_at).toLocaleDateString()}
                  </p>
                  <div className="flex justify-center gap-3 mt-4">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">All required data is available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">AI narratives will be generated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Evidence references will be included</span>
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleGenerateAQAR}>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate AQAR
                    </Button>
                    <Button variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                AQAR Submission History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aqarReports.map((aqar) => (
                  <div 
                    key={aqar.id} 
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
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
                    <div className="flex items-center gap-3">
                      <Badge variant={aqar.submitted_to_naac ? 'default' : 'secondary'}>
                        {aqar.submitted_to_naac ? (
                          <><CheckCircle2 className="h-3 w-3 mr-1" /> Submitted</>
                        ) : (
                          'Draft'
                        )}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                      {aqar.submitted_to_naac && (
                        <Button variant="ghost" size="icon">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                
                {aqarReports.length === 0 && (
                  <div className="text-center py-12">
                    <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No AQAR history available</p>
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
