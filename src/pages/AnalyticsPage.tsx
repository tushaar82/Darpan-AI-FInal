import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDashboardStore, useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Users, 
  FileText, 
  Clock,
  Download,
  Calendar,
  Award,
  Activity,
  BarChart3,
  PieChart,
  LineChart,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

const mockTrendData = [
  { month: 'Jan', score: 3.2, documents: 45, tasks: 12 },
  { month: 'Feb', score: 3.35, documents: 52, tasks: 15 },
  { month: 'Mar', score: 3.48, documents: 68, tasks: 18 },
  { month: 'Apr', score: 3.52, documents: 75, tasks: 14 },
  { month: 'May', score: 3.61, documents: 82, tasks: 11 },
  { month: 'Jun', score: 3.67, documents: 89, tasks: 9 },
];

const mockCriterionComparison = [
  { name: 'C1: Curricular Aspects', current: 85, previous: 78, benchmark: 90 },
  { name: 'C2: Teaching-Learning', current: 82, previous: 75, benchmark: 85 },
  { name: 'C3: Research', current: 78, previous: 70, benchmark: 80 },
  { name: 'C4: Infrastructure', current: 88, previous: 82, benchmark: 85 },
  { name: 'C5: Student Support', current: 91, previous: 85, benchmark: 88 },
  { name: 'C6: Governance', current: 86, previous: 80, benchmark: 85 },
  { name: 'C7: Institutional Values', current: 89, previous: 84, benchmark: 90 },
];

const mockDocumentTypes = [
  { name: 'Academic', value: 35, color: '#22c55e' },
  { name: 'Financial', value: 20, color: '#3b82f6' },
  { name: 'Administrative', value: 25, color: '#f59e0b' },
  { name: 'Infrastructure', value: 15, color: '#8b5cf6' },
  { name: 'Other', value: 5, color: '#6b7280' },
];

const mockTaskDistribution = [
  { name: 'Completed', value: 68, color: '#22c55e' },
  { name: 'In Progress', value: 22, color: '#3b82f6' },
  { name: 'Pending', value: 8, color: '#f59e0b' },
  { name: 'Overdue', value: 2, color: '#ef4444' },
];

const mockUserActivity = [
  { day: 'Mon', uploads: 12, edits: 8, reviews: 5 },
  { day: 'Tue', uploads: 15, edits: 12, reviews: 7 },
  { day: 'Wed', uploads: 18, edits: 15, reviews: 9 },
  { day: 'Thu', uploads: 14, edits: 10, reviews: 6 },
  { day: 'Fri', uploads: 20, edits: 18, reviews: 11 },
  { day: 'Sat', uploads: 8, edits: 4, reviews: 3 },
  { day: 'Sun', uploads: 5, edits: 2, reviews: 1 },
];

const mockRadarData = [
  { subject: 'C1', A: 85, B: 78, fullMark: 100 },
  { subject: 'C2', A: 82, B: 75, fullMark: 100 },
  { subject: 'C3', A: 78, B: 70, fullMark: 100 },
  { subject: 'C4', A: 88, B: 82, fullMark: 100 },
  { subject: 'C5', A: 91, B: 85, fullMark: 100 },
  { subject: 'C6', A: 86, B: 80, fullMark: 100 },
  { subject: 'C7', A: 89, B: 84, fullMark: 100 },
];

const helpContent = {
  title: 'Advanced Analytics',
  description: 'Comprehensive analytics and insights for your NAAC accreditation journey.',
  sections: [
    {
      title: 'Performance Trends',
      content: 'Track your CGPA progression over time and monitor document uploads and task completion rates.'
    },
    {
      title: 'Criterion Analysis',
      content: 'Compare performance across all 7 NAAC criteria with benchmark comparisons.'
    },
    {
      title: 'Team Productivity',
      content: 'Monitor user activity, document contributions, and review cycles.'
    }
  ]
};

export function AnalyticsPage() {
  const { user } = useAuthStore();
  const { cgpaSimulation, criterionProgress } = useDashboardStore();
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [activeTab, setActiveTab] = useState('overview');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsExporting(false);
  };

  const statCards = [
    {
      title: 'Current CGPA',
      value: cgpaSimulation?.projectedCGPA.toFixed(2) || '3.67',
      change: '+0.15',
      trend: 'up',
      icon: Award,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Documents Uploaded',
      value: '89',
      change: '+12',
      trend: 'up',
      icon: FileText,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Tasks Completed',
      value: '68/100',
      change: '68%',
      trend: 'up',
      icon: CheckCircle2,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Avg. Response Time',
      value: '2.3 days',
      change: '-0.5',
      trend: 'down',
      icon: Clock,
      color: 'text-amber-500',
      bgColor: 'bg-amber-50'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Advanced Analytics</h1>
          <p className="text-muted-foreground">
            Deep insights into your accreditation progress
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[160px]">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleExport} disabled={isExporting}>
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export Report'}
          </Button>
          <HelpDrawer content={helpContent} />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center gap-1 text-xs">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-green-500" />
                    )}
                    <span className={stat.trend === 'up' ? 'text-green-500' : 'text-green-500'}>
                      {stat.change}
                    </span>
                    <span className="text-muted-foreground">vs last period</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="overview">
            <BarChart3 className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="criteria">
            <PieChart className="h-4 w-4 mr-2" />
            Criteria
          </TabsTrigger>
          <TabsTrigger value="team">
            <Users className="h-4 w-4 mr-2" />
            Team
          </TabsTrigger>
          <TabsTrigger value="trends">
            <LineChart className="h-4 w-4 mr-2" />
            Trends
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* CGPA Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  CGPA Progress Over Time
                </CardTitle>
                <CardDescription>
                  Track your accreditation score improvement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockTrendData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[3, 4]} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#22c55e" 
                      fillOpacity={1} 
                      fill="url(#colorScore)" 
                      name="CGPA"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Radar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Criterion Performance Radar
                </CardTitle>
                <CardDescription>
                  Compare current vs previous cycle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={mockRadarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name="Current Cycle"
                      dataKey="A"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.3}
                    />
                    <Radar
                      name="Previous Cycle"
                      dataKey="B"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.1}
                    />
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                  <div className="p-2 bg-green-100 rounded-full">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-green-900">Strong Improvement</p>
                    <p className="text-sm text-green-700">
                      Criterion 5 (Student Support) has improved by 12% compared to last cycle
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg">
                  <div className="p-2 bg-amber-100 rounded-full">
                    <Target className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-amber-900">Action Required</p>
                    <p className="text-sm text-amber-700">
                      Criterion 3 (Research) is below benchmark. Focus on faculty publications
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-900">On Track</p>
                    <p className="text-sm text-blue-700">
                      Document upload rate is 23% higher than average institutions
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Criteria Tab */}
        <TabsContent value="criteria" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Criterion Comparison */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Criterion Comparison</CardTitle>
                <CardDescription>
                  Current vs Previous Cycle vs Benchmark
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={mockCriterionComparison} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={150} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="previous" name="Previous Cycle" fill="#94a3b8" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="current" name="Current" fill="#22c55e" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="benchmark" name="Benchmark" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Document Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Document Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <RePieChart>
                    <Pie
                      data={mockDocumentTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {mockDocumentTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {mockDocumentTypes.map((type, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: type.color }}
                        />
                        <span>{type.name}</span>
                      </div>
                      <span className="font-medium">{type.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* User Activity Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly User Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockUserActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="uploads" name="Uploads" fill="#22c55e" />
                    <Bar dataKey="edits" name="Edits" fill="#3b82f6" />
                    <Bar dataKey="reviews" name="Reviews" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Task Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Task Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RePieChart>
                    <Pie
                      data={mockTaskDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {mockTaskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Comprehensive Trend Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ReLineChart data={mockTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line 
                    yAxisId="left" 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#22c55e" 
                    strokeWidth={3}
                    name="CGPA Score"
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="documents" 
                    stroke="#3b82f6" 
                    name="Documents"
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="tasks" 
                    stroke="#f59e0b" 
                    name="Tasks Completed"
                  />
                </ReLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
