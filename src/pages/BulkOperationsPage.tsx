import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Upload, 
  Download, 
  FileSpreadsheet, 
  FileJson,
  FileText,
  CheckCircle2, 
  AlertCircle,
  X,
  ArrowRight,
  Database,
  RefreshCw,
  FileCheck,
  Trash2,
  Eye,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

type ImportStatus = 'pending' | 'processing' | 'completed' | 'error';
type ExportFormat = 'excel' | 'csv' | 'json' | 'pdf';

interface ImportJob {
  id: string;
  fileName: string;
  fileType: string;
  recordCount: number;
  processedCount: number;
  status: ImportStatus;
  errors: string[];
  createdAt: string;
}

interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  fields: string[];
}

const exportTemplates: ExportTemplate[] = [
  {
    id: 'metrics-all',
    name: 'All Metrics Data',
    description: 'Export all metric data across all criteria and years',
    category: 'metrics',
    fields: ['metric_id', 'criterion', 'ki', 'year', 'value', 'score', 'status']
  },
  {
    id: 'metrics-criterion',
    name: 'Criterion-Specific Metrics',
    description: 'Export metrics for a selected criterion',
    category: 'metrics',
    fields: ['metric_id', 'ki', 'year', 'value', 'score', 'narrative']
  },
  {
    id: 'documents-all',
    name: 'Document Registry',
    description: 'Complete document inventory with metadata',
    category: 'documents',
    fields: ['doc_id', 'name', 'type', 'tags', 'upload_date', 'expiry', 'status']
  },
  {
    id: 'tasks-report',
    name: 'Task Completion Report',
    description: 'All tasks with status and assignments',
    category: 'tasks',
    fields: ['task_id', 'title', 'assignee', 'criterion', 'due_date', 'status', 'priority']
  },
  {
    id: 'narratives',
    name: 'Narrative Reports',
    description: 'All AI-generated and finalized narratives',
    category: 'narratives',
    fields: ['metric_id', 'ai_draft', 'final_text', 'word_count', 'status', 'version']
  },
  {
    id: 'user-activity',
    name: 'User Activity Log',
    description: 'Complete audit trail of user actions',
    category: 'audit',
    fields: ['timestamp', 'user', 'action', 'entity', 'details']
  }
];

const academicYears = ['2019-20', '2020-21', '2021-22', '2022-23', '2023-24'];
const criteriaList = [
  { id: 1, name: 'Criterion 1: Curricular Aspects' },
  { id: 2, name: 'Criterion 2: Teaching-Learning' },
  { id: 3, name: 'Criterion 3: Research' },
  { id: 4, name: 'Criterion 4: Infrastructure' },
  { id: 5, name: 'Criterion 5: Student Support' },
  { id: 6, name: 'Criterion 6: Governance' },
  { id: 7, name: 'Criterion 7: Institutional Values' },
];

export function BulkOperationsPage() {
  const [activeTab, setActiveTab] = useState('import');
  const [importJobs, setImportJobs] = useState<ImportJob[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('excel');
  const [selectedYears, setSelectedYears] = useState<string[]>(['2023-24']);
  const [selectedCriteria, setSelectedCriteria] = useState<number[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [previewData, setPreviewData] = useState<any[] | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newJob: ImportJob = {
      id: Math.random().toString(36).substr(2, 9),
      fileName: file.name,
      fileType: file.type,
      recordCount: Math.floor(Math.random() * 500) + 50,
      processedCount: 0,
      status: 'pending',
      errors: [],
      createdAt: new Date().toISOString()
    };

    setImportJobs(prev => [newJob, ...prev]);
    setIsImporting(true);

    // Simulate import process
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setImportProgress(progress);
      
      setImportJobs(prev => prev.map(job => 
        job.id === newJob.id 
          ? { ...job, status: 'processing', processedCount: Math.floor(job.recordCount * progress / 100) }
          : job
      ));

      if (progress >= 100) {
        clearInterval(interval);
        setIsImporting(false);
        setImportProgress(0);
        
        // Simulate some errors for demo
        const hasErrors = Math.random() > 0.7;
        setImportJobs(prev => prev.map(job => 
          job.id === newJob.id 
            ? { 
                ...job, 
                status: hasErrors ? 'error' : 'completed',
                errors: hasErrors ? ['Invalid data format in row 45', 'Missing required field in row 78'] : []
              }
            : job
        ));
      }
    }, 300);
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsExporting(false);
  };

  const handlePreview = () => {
    // Generate preview data
    const preview = Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      metric_id: `2.4.${i + 1}`,
      criterion: 'Criterion 2',
      year: '2023-24',
      value: Math.floor(Math.random() * 100),
      score: (Math.random() * 20).toFixed(2),
      status: Math.random() > 0.3 ? 'Complete' : 'Pending'
    }));
    setPreviewData(preview);
    setShowPreview(true);
  };

  const getStatusBadge = (status: ImportStatus) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 mr-1" /> Completed</Badge>;
      case 'processing':
        return <Badge className="bg-blue-500"><RefreshCw className="h-3 w-3 mr-1 animate-spin" /> Processing</Badge>;
      case 'error':
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" /> Error</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const filteredTemplates = selectedTemplate 
    ? exportTemplates.filter(t => t.category === selectedTemplate)
    : exportTemplates;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Bulk Operations</h1>
        <p className="text-muted-foreground">
          Import and export data in bulk
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="import">
            <Upload className="h-4 w-4 mr-2" />
            Import Data
          </TabsTrigger>
          <TabsTrigger value="export">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </TabsTrigger>
        </TabsList>

        {/* Import Tab */}
        <TabsContent value="import" className="space-y-4">
          {/* Upload Zone */}
          <Card>
            <CardContent className="p-8">
              <div 
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept=".csv,.xlsx,.xls,.json"
                  onChange={handleFileSelect}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">Upload File</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop or click to upload CSV, Excel, or JSON files
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Excel (.xlsx, .xls)</span>
                  <span className="mx-2">•</span>
                  <FileText className="h-4 w-4" />
                  <span>CSV (.csv)</span>
                  <span className="mx-2">•</span>
                  <FileJson className="h-4 w-4" />
                  <span>JSON (.json)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Import Progress */}
          {isImporting && (
            <Card>
              <CardContent className="p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Importing data...</span>
                    <span className="text-sm text-muted-foreground">{importProgress}%</span>
                  </div>
                  <Progress value={importProgress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Import History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Import History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {importJobs.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <FileCheck className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No imports yet. Upload a file to get started.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {importJobs.map((job) => (
                    <div 
                      key={job.id} 
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <FileSpreadsheet className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{job.fileName}</p>
                          <p className="text-sm text-muted-foreground">
                            {job.processedCount} of {job.recordCount} records processed
                          </p>
                          {job.errors.length > 0 && (
                            <div className="mt-2 space-y-1">
                              {job.errors.map((error, idx) => (
                                <p key={idx} className="text-xs text-red-500 flex items-center gap-1">
                                  <AlertCircle className="h-3 w-3" />
                                  {error}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(job.status)}
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Import Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Import Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">File Format</h4>
                  <p className="text-sm text-muted-foreground">
                    Use CSV or Excel format with headers in the first row
                  </p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Required Fields</h4>
                  <p className="text-sm text-muted-foreground">
                    Ensure metric_id, criterion, and value columns are present
                  </p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Data Validation</h4>
                  <p className="text-sm text-muted-foreground">
                    Values will be validated against NAAC scoring guidelines
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Export Tab */}
        <TabsContent value="export" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Export Options */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Export Configuration</CardTitle>
                <CardDescription>
                  Select what data to export and in what format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Template Selection */}
                <div className="space-y-2">
                  <Label>Export Template</Label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a template" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Templates</SelectItem>
                      <SelectItem value="metrics">Metrics Data</SelectItem>
                      <SelectItem value="documents">Documents</SelectItem>
                      <SelectItem value="tasks">Tasks</SelectItem>
                      <SelectItem value="narratives">Narratives</SelectItem>
                      <SelectItem value="audit">Audit Logs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Template List */}
                <div className="space-y-2">
                  <Label>Available Templates</Label>
                  <ScrollArea className="h-[250px] border rounded-lg">
                    <div className="p-4 space-y-3">
                      {filteredTemplates.map((template) => (
                        <div 
                          key={template.id}
                          className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium">{template.name}</p>
                              <p className="text-sm text-muted-foreground">{template.description}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {template.fields.slice(0, 4).map((field) => (
                                  <Badge key={field} variant="outline" className="text-xs">
                                    {field}
                                  </Badge>
                                ))}
                                {template.fields.length > 4 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{template.fields.length - 4} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>

                {/* Format Selection */}
                <div className="space-y-2">
                  <Label>Export Format</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {(['excel', 'csv', 'json', 'pdf'] as ExportFormat[]).map((format) => (
                      <button
                        key={format}
                        onClick={() => setExportFormat(format)}
                        className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-colors ${
                          exportFormat === format 
                            ? 'border-primary bg-primary/5' 
                            : 'hover:bg-muted/50'
                        }`}
                      >
                        {format === 'excel' && <FileSpreadsheet className="h-6 w-6 text-green-600" />}
                        {format === 'csv' && <FileText className="h-6 w-6 text-blue-600" />}
                        {format === 'json' && <FileJson className="h-6 w-6 text-purple-600" />}
                        {format === 'pdf' && <FileText className="h-6 w-6 text-red-600" />}
                        <span className="text-sm font-medium uppercase">{format}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filters */}
                <div className="space-y-4">
                  <Label>Filters</Label>
                  
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Academic Years</Label>
                    <div className="flex flex-wrap gap-2">
                      {academicYears.map((year) => (
                        <label key={year} className="flex items-center gap-2 px-3 py-1 border rounded-full cursor-pointer hover:bg-muted/50">
                          <Checkbox 
                            checked={selectedYears.includes(year)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedYears([...selectedYears, year]);
                              } else {
                                setSelectedYears(selectedYears.filter(y => y !== year));
                              }
                            }}
                          />
                          <span className="text-sm">{year}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Criteria (Optional)</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {criteriaList.map((criterion) => (
                        <label key={criterion.id} className="flex items-center gap-2 p-2 border rounded-lg cursor-pointer hover:bg-muted/50">
                          <Checkbox 
                            checked={selectedCriteria.includes(criterion.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedCriteria([...selectedCriteria, criterion.id]);
                              } else {
                                setSelectedCriteria(selectedCriteria.filter(c => c !== criterion.id));
                              }
                            }}
                          />
                          <span className="text-sm">Criterion {criterion.id}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="outline" onClick={handlePreview}>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Data
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={handleExport}
                    disabled={isExporting}
                  >
                    {isExporting ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating Export...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Export Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Estimated Records</p>
                  <p className="text-2xl font-bold">~2,450</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">File Size (Approx)</p>
                  <p className="text-2xl font-bold">~1.2 MB</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Selected Years</p>
                  <p className="text-2xl font-bold">{selectedYears.length}</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Selected Criteria</p>
                  <p className="text-2xl font-bold">{selectedCriteria.length || 'All'}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Data Preview</DialogTitle>
            <DialogDescription>
              Preview of the first 5 records to be exported
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  {previewData && Object.keys(previewData[0]).map((key) => (
                    <TableHead key={key} className="capitalize">{key.replace('_', ' ')}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {previewData?.map((row, idx) => (
                  <TableRow key={idx}>
                    {Object.values(row).map((value: any, vIdx) => (
                      <TableCell key={vIdx}>{value}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
