import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { useInstitutionStore } from '@/store';
import { demoApi, helpContent } from '@/api/demoApi';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { 
  AlertTriangle, 
  Upload, 
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  History,
  Loader2
} from 'lucide-react';

export function DVVPage() {
  const { institution } = useInstitutionStore();
  const [deviations, setDeviations] = useState<any[]>([]);
  const [selectedDeviation, setSelectedDeviation] = useState<any>(null);
  const [responseText, setResponseText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const timeRemaining = { days: 5, hours: 14 };

  useEffect(() => {
    const loadDeviations = async () => {
      if (!institution) return;
      const data = await demoApi.getDVVDeviations();
      setDeviations(data);
    };
    loadDeviations();
  }, [institution]);

  const handleGenerateResponse = async () => {
    setIsGenerating(true);
    try {
      const response = await demoApi.generateDVVResponse();
      setResponseText(response);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmitResponse = async (deviationId: string) => {
    await demoApi.respondToDeviation(deviationId, responseText);
    const data = await demoApi.getDVVDeviations();
    setDeviations(data);
    setSelectedDeviation(null);
    setResponseText('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" /> Pending Response</Badge>;
      case 'responded':
        return <Badge variant="outline" className="text-blue-500"><Clock className="h-3 w-3 mr-1" /> Responded</Badge>;
      case 'accepted':
        return <Badge variant="outline" className="text-green-500"><CheckCircle2 className="h-3 w-3 mr-1" /> Accepted</Badge>;
      default:
        return null;
    }
  };

  const pendingCount = deviations.filter(d => d.status === 'pending').length;
  const respondedCount = deviations.filter(d => d.status === 'responded').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">DVV Response Center</h1>
          <p className="text-muted-foreground">
            Respond to NAAC Data Validation and Verification deviations
          </p>
        </div>
        <HelpDrawer content={helpContent.dvv} />
      </div>

      {/* Alert Banner */}
      {pendingCount > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>
              <strong>Action Required:</strong> {pendingCount} deviation{pendingCount > 1 ? 's' : ''} pending response. 
              Time remaining: {timeRemaining.days} days {timeRemaining.hours} hours
            </span>
            <Button variant="outline" size="sm" className="border-destructive-foreground">
              View All
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Deviations</p>
              <p className="text-2xl font-bold">{deviations.length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-destructive">{pendingCount}</p>
            </div>
            <Clock className="h-8 w-8 text-destructive" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Responded</p>
              <p className="text-2xl font-bold text-blue-500">{respondedCount}</p>
            </div>
            <CheckCircle2 className="h-8 w-8 text-blue-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Accepted</p>
              <p className="text-2xl font-bold text-green-500">0</p>
            </div>
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="deviations">
        <TabsList>
          <TabsTrigger value="deviations">Deviations</TabsTrigger>
          <TabsTrigger value="upload">Upload Report</TabsTrigger>
          <TabsTrigger value="history">Response History</TabsTrigger>
        </TabsList>

        <TabsContent value="deviations" className="space-y-4">
          {deviations.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle2 className="h-12 w-12 mx-auto text-green-500 mb-4" />
                <p className="text-lg font-medium">No Deviations Found</p>
                <p className="text-muted-foreground">
                  Upload the NAAC deviation report to see deviations
                </p>
              </CardContent>
            </Card>
          ) : (
            deviations.map((deviation) => (
              <Card key={deviation.id} className={deviation.status === 'pending' ? 'border-destructive' : ''}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline">Metric {deviation.metric_id}</Badge>
                        {getStatusBadge(deviation.status)}
                      </div>
                      <h3 className="font-medium mb-2">{deviation.metric_name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {deviation.naac_deviation_text}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 bg-muted p-3 rounded-lg mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Your Claim</p>
                          <p className="font-medium">{deviation.institution_original_value}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">NAAC Verified</p>
                          <p className="font-medium text-destructive">{deviation.naac_verified_value}</p>
                        </div>
                      </div>

                      {deviation.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm"
                            onClick={() => setSelectedDeviation(deviation)}
                          >
                            <Sparkles className="h-4 w-4 mr-2" />
                            Draft Response
                          </Button>
                          <Button variant="outline" size="sm">
                            <Upload className="h-4 w-4 mr-2" />
                            Add Evidence
                          </Button>
                        </div>
                      )}

                      {deviation.status === 'responded' && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-sm font-medium text-blue-900 mb-1">Your Response</p>
                          <p className="text-sm text-blue-700">{deviation.final_response || deviation.ai_response_draft}</p>
                          <p className="text-xs text-blue-500 mt-2">
                            Submitted on {new Date().toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right ml-4">
                      <p className="text-xs text-muted-foreground">Deadline</p>
                      <p className="text-sm font-medium">
                        {new Date(deviation.deadline).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="upload">
          <Card>
            <CardHeader>
              <CardTitle>Upload DVV Deviation Report</CardTitle>
              <CardDescription>
                Upload the PDF report received from NAAC to automatically extract deviations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center hover:bg-accent transition-colors cursor-pointer"
                onClick={() => {}}
              >
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="font-medium">Click to upload or drag and drop</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Upload NAAC DVV deviation report PDF
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  AI will automatically extract all deviations
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Response History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Metric 3.3.1 Response</p>
                    <p className="text-sm text-muted-foreground">
                      Submitted on {new Date().toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-blue-500">Under Review</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Response Dialog */}
      <Dialog open={!!selectedDeviation} onOpenChange={() => setSelectedDeviation(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Draft Response - Metric {selectedDeviation?.metric_id}</DialogTitle>
            <DialogDescription>
              Use AI to draft a formal response to this deviation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm font-medium mb-1">Deviation Details</p>
              <p className="text-sm text-muted-foreground">
                {selectedDeviation?.naac_deviation_text}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Response</Label>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleGenerateResponse}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate with AI
                    </>
                  )}
                </Button>
              </div>
              <Textarea
                value={responseText || selectedDeviation?.ai_response_draft}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Enter your response or generate with AI..."
                className="min-h-[200px]"
              />
            </div>

            <div className="space-y-2">
              <Label>Additional Evidence (Optional)</Label>
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Upload Supporting Documents
              </Button>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedDeviation(null)}>
                Cancel
              </Button>
              <Button 
                onClick={() => handleSubmitResponse(selectedDeviation?.id)}
                disabled={!responseText && !selectedDeviation?.ai_response_draft}
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Response
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
