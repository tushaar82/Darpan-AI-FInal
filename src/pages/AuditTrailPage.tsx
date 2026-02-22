import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { 
  History, 
  Search, 
  Download, 
  Filter,
  User,
  FileText,
  Edit,
  Trash2,
  Upload,
  CheckCircle2,
  X,
  Calendar,
  Clock,
  ArrowRight,
  Shield,
  AlertTriangle,
  Info,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

type ActionType = 'create' | 'update' | 'delete' | 'view' | 'export' | 'import' | 'approve' | 'reject' | 'login' | 'logout';
type EntityType = 'document' | 'metric' | 'narrative' | 'task' | 'user' | 'institution' | 'ssr' | 'report';
type SeverityLevel = 'info' | 'warning' | 'critical';

interface AuditLog {
  id: string;
  timestamp: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    ipAddress: string;
  };
  action: ActionType;
  entity: {
    type: EntityType;
    id: string;
    name: string;
  };
  description: string;
  details: Record<string, any>;
  severity: SeverityLevel;
  beforeValue?: Record<string, any>;
  afterValue?: Record<string, any>;
}

const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-02-22T14:30:00Z',
    user: { id: 'u1', name: 'Dr. Rajesh Kumar', email: 'rajesh@college.edu', role: 'Principal', ipAddress: '192.168.1.45' },
    action: 'approve',
    entity: { type: 'narrative', id: 'n1', name: 'Metric 2.4.2 Narrative' },
    description: 'Approved narrative for Metric 2.4.2',
    details: { version: 3, wordCount: 450 },
    severity: 'info'
  },
  {
    id: '2',
    timestamp: '2024-02-22T13:15:00Z',
    user: { id: 'u2', name: 'Prof. Priya Sharma', email: 'priya@college.edu', role: 'IQAC Coordinator', ipAddress: '192.168.1.46' },
    action: 'update',
    entity: { type: 'metric', id: 'm1', name: 'Metric 2.4.2 - Pass Percentage' },
    description: 'Updated metric value for 2023-24',
    details: { year: '2023-24', field: 'value' },
    severity: 'info',
    beforeValue: { value: 82 },
    afterValue: { value: 85 }
  },
  {
    id: '3',
    timestamp: '2024-02-22T12:45:00Z',
    user: { id: 'u3', name: 'Dr. Amit Patel', email: 'amit@college.edu', role: 'HOD', ipAddress: '192.168.1.47' },
    action: 'upload',
    entity: { type: 'document', id: 'd1', name: 'Faculty_List_2024.pdf' },
    description: 'Uploaded document for Metric 2.4.1',
    details: { fileSize: '2.4 MB', metricTag: '2.4.1' },
    severity: 'info'
  },
  {
    id: '4',
    timestamp: '2024-02-22T11:30:00Z',
    user: { id: 'u4', name: 'System', email: 'system@accredai.com', role: 'System', ipAddress: '127.0.0.1' },
    action: 'export',
    entity: { type: 'report', id: 'r1', name: 'SSR Draft v2.1' },
    description: 'Automated backup export completed',
    details: { format: 'pdf', size: '15.2 MB' },
    severity: 'info'
  },
  {
    id: '5',
    timestamp: '2024-02-22T10:20:00Z',
    user: { id: 'u5', name: 'Anonymous', email: 'unknown', role: 'Unknown', ipAddress: '203.0.113.45' },
    action: 'login',
    entity: { type: 'user', id: 'u5', name: 'Login Attempt' },
    description: 'Failed login attempt - Invalid credentials',
    details: { attempts: 3 },
    severity: 'warning'
  },
  {
    id: '6',
    timestamp: '2024-02-22T09:15:00Z',
    user: { id: 'u6', name: 'Dr. Sunita Verma', email: 'sunita@college.edu', role: 'Faculty', ipAddress: '192.168.1.48' },
    action: 'delete',
    entity: { type: 'document', id: 'd2', name: 'Old_Certificate.pdf' },
    description: 'Deleted expired certificate document',
    details: { reason: 'Expired', expiryDate: '2023-12-31' },
    severity: 'critical'
  },
  {
    id: '7',
    timestamp: '2024-02-22T08:30:00Z',
    user: { id: 'u1', name: 'Dr. Rajesh Kumar', email: 'rajesh@college.edu', role: 'Principal', ipAddress: '192.168.1.45' },
    action: 'create',
    entity: { type: 'task', id: 't1', name: 'Update Criterion 3 Data' },
    description: 'Created new task for IQAC team',
    details: { assignee: 'Prof. Priya Sharma', dueDate: '2024-02-28' },
    severity: 'info'
  },
  {
    id: '8',
    timestamp: '2024-02-22T07:45:00Z',
    user: { id: 'u2', name: 'Prof. Priya Sharma', email: 'priya@college.edu', role: 'IQAC Coordinator', ipAddress: '192.168.1.46' },
    action: 'import',
    entity: { type: 'metric', id: 'batch1', name: 'Batch Import - 45 records' },
    description: 'Bulk import of metric data from Excel',
    details: { records: 45, success: 43, failed: 2 },
    severity: 'info'
  },
  {
    id: '9',
    timestamp: '2024-02-21T18:20:00Z',
    user: { id: 'u3', name: 'Dr. Amit Patel', email: 'amit@college.edu', role: 'HOD', ipAddress: '192.168.1.47' },
    action: 'view',
    entity: { type: 'ssr', id: 'ssr1', name: 'Self Study Report' },
    description: 'Viewed SSR draft document',
    details: { section: 'Criterion 2', pages: 12 },
    severity: 'info'
  },
  {
    id: '10',
    timestamp: '2024-02-21T16:00:00Z',
    user: { id: 'u1', name: 'Dr. Rajesh Kumar', email: 'rajesh@college.edu', role: 'Principal', ipAddress: '192.168.1.45' },
    action: 'logout',
    entity: { type: 'user', id: 'u1', name: 'Session' },
    description: 'User logged out',
    details: { sessionDuration: '4h 23m' },
    severity: 'info'
  }
];

const actionIcons: Record<ActionType, typeof Edit> = {
  create: FileText,
  update: Edit,
  delete: Trash2,
  view: Info,
  export: Download,
  import: Upload,
  approve: CheckCircle2,
  reject: X,
  login: User,
  logout: User
};

const actionColors: Record<ActionType, string> = {
  create: 'bg-green-500',
  update: 'bg-blue-500',
  delete: 'bg-red-500',
  view: 'bg-gray-500',
  export: 'bg-purple-500',
  import: 'bg-purple-500',
  approve: 'bg-green-500',
  reject: 'bg-red-500',
  login: 'bg-blue-500',
  logout: 'bg-gray-500'
};

const severityColors: Record<SeverityLevel, string> = {
  info: 'bg-blue-500',
  warning: 'bg-amber-500',
  critical: 'bg-red-500'
};

export function AuditTrailPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<ActionType | 'all'>('all');
  const [entityFilter, setEntityFilter] = useState<EntityType | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'all'>('all');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredLogs = useMemo(() => {
    return mockAuditLogs.filter(log => {
      const matchesSearch = 
        log.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.entity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAction = actionFilter === 'all' || log.action === actionFilter;
      const matchesEntity = entityFilter === 'all' || log.entity.type === entityFilter;
      const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
      
      return matchesSearch && matchesAction && matchesEntity && matchesSeverity;
    });
  }, [searchQuery, actionFilter, entityFilter, severityFilter]);

  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredLogs.slice(start, start + itemsPerPage);
  }, [filteredLogs, currentPage]);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 24) {
      return hours === 0 ? 'Just now' : `${hours}h ago`;
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleExport = () => {
    // Simulate export
    alert('Audit log export started. You will receive an email when ready.');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Audit Trail</h1>
          <p className="text-muted-foreground">
            Complete activity log for compliance and security
          </p>
        </div>
        <Button variant="outline" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Export Logs
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <History className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Activities</p>
                <p className="text-xl font-bold">1,247</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Security Events</p>
                <p className="text-xl font-bold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <User className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={actionFilter} onValueChange={(v) => setActionFilter(v as ActionType | 'all')}>
              <SelectTrigger>
                <SelectValue placeholder="All Actions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="create">Create</SelectItem>
                <SelectItem value="update">Update</SelectItem>
                <SelectItem value="delete">Delete</SelectItem>
                <SelectItem value="view">View</SelectItem>
                <SelectItem value="export">Export</SelectItem>
                <SelectItem value="import">Import</SelectItem>
                <SelectItem value="approve">Approve</SelectItem>
                <SelectItem value="login">Login</SelectItem>
              </SelectContent>
            </Select>
            <Select value={entityFilter} onValueChange={(v) => setEntityFilter(v as EntityType | 'all')}>
              <SelectTrigger>
                <SelectValue placeholder="All Entities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Entities</SelectItem>
                <SelectItem value="document">Document</SelectItem>
                <SelectItem value="metric">Metric</SelectItem>
                <SelectItem value="narrative">Narrative</SelectItem>
                <SelectItem value="task">Task</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="ssr">SSR</SelectItem>
              </SelectContent>
            </Select>
            <Select value={severityFilter} onValueChange={(v) => setSeverityFilter(v as SeverityLevel | 'all')}>
              <SelectTrigger>
                <SelectValue placeholder="All Severities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setActionFilter('all');
              setEntityFilter('all');
              setSeverityFilter('all');
            }}>
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
          <CardDescription>
            Showing {paginatedLogs.length} of {filteredLogs.length} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead className="text-right">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLogs.map((log) => {
                const ActionIcon = actionIcons[log.action];
                return (
                  <TableRow 
                    key={log.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedLog(log)}
                  >
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {formatTimestamp(log.timestamp)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                          {log.user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{log.user.name}</p>
                          <p className="text-xs text-muted-foreground">{log.user.role}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`p-1 rounded ${actionColors[log.action]}`}>
                          <ActionIcon className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-sm capitalize">{log.action}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs capitalize">
                        {log.entity.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {log.description}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${severityColors[log.severity]} text-white text-xs`}>
                        {log.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Log Detail Dialog */}
      <Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        <DialogContent className="max-w-2xl">
          {selectedLog && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Activity Details
                </DialogTitle>
                <DialogDescription>
                  Complete information about this activity
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                  <div className={`p-3 rounded-lg ${actionColors[selectedLog.action]}`}>
                    {(() => {
                      const Icon = actionIcons[selectedLog.action];
                      return <Icon className="h-6 w-6 text-white" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg">{selectedLog.description}</h3>
                    <p className="text-sm text-muted-foreground">
                      {new Date(selectedLog.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <Badge className={`${severityColors[selectedLog.severity]} text-white`}>
                    {selectedLog.severity}
                  </Badge>
                </div>

                {/* User Information */}
                <div className="space-y-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <User className="h-4 w-4" />
                    User Information
                  </h4>
                  <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{selectedLog.user.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{selectedLog.user.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Role</p>
                      <p className="font-medium">{selectedLog.user.role}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">IP Address</p>
                      <p className="font-medium">{selectedLog.user.ipAddress}</p>
                    </div>
                  </div>
                </div>

                {/* Entity Information */}
                <div className="space-y-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Entity Information
                  </h4>
                  <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-medium capitalize">{selectedLog.entity.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{selectedLog.entity.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">ID</p>
                      <p className="font-medium text-xs">{selectedLog.entity.id}</p>
                    </div>
                  </div>
                </div>

                {/* Change Details */}
                {(selectedLog.beforeValue || selectedLog.afterValue) && (
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Edit className="h-4 w-4" />
                      Changes
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedLog.beforeValue && (
                        <div className="p-4 border rounded-lg bg-red-50">
                          <p className="text-sm text-red-600 font-medium mb-2">Before</p>
                          <pre className="text-xs overflow-auto">
                            {JSON.stringify(selectedLog.beforeValue, null, 2)}
                          </pre>
                        </div>
                      )}
                      {selectedLog.afterValue && (
                        <div className="p-4 border rounded-lg bg-green-50">
                          <p className="text-sm text-green-600 font-medium mb-2">After</p>
                          <pre className="text-xs overflow-auto">
                            {JSON.stringify(selectedLog.afterValue, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Additional Details */}
                <div className="space-y-3">
                  <h4 className="font-medium">Additional Details</h4>
                  <div className="p-4 border rounded-lg">
                    <pre className="text-xs overflow-auto">
                      {JSON.stringify(selectedLog.details, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
