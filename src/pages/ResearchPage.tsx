import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Award, 
  FileText, 
  TrendingUp,
  Users,
  Calendar,
  ExternalLink,
  Plus,
  Download,
  Search,
  Filter,
  Building2,
  DollarSign
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { helpContent } from '@/api/demoApi';

interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  type: 'journal' | 'conference' | 'book' | 'chapter';
  citations: number;
  impactFactor?: number;
  doi?: string;
  isUGCApproved: boolean;
  department: string;
}

interface ResearchProject {
  id: string;
  title: string;
  pi: string;
  coInvestigators: string[];
  fundingAgency: string;
  amount: number;
  duration: string;
  status: 'ongoing' | 'completed' | 'sanctioned';
  department: string;
  year: number;
}

interface Patent {
  id: string;
  title: string;
  inventors: string[];
  type: 'patent' | 'copyright' | 'trademark';
  status: 'filed' | 'granted' | 'published';
  year: number;
  number?: string;
  department: string;
}

const mockPublications: Publication[] = [
  {
    id: '1',
    title: 'Machine Learning Approaches for Predicting Student Performance in Higher Education',
    authors: ['Dr. Rajesh Kumar Sharma', 'Dr. Priya Verma'],
    journal: 'IEEE Transactions on Education',
    year: 2023,
    type: 'journal',
    citations: 15,
    impactFactor: 3.2,
    doi: '10.1109/TE.2023.1234567',
    isUGCApproved: true,
    department: 'Computer Science'
  },
  {
    id: '2',
    title: 'Blockchain Technology in Educational Credential Verification',
    authors: ['Dr. Priya Verma', 'Prof. Amit Kumar'],
    journal: 'International Journal of Emerging Technologies in Learning',
    year: 2023,
    type: 'journal',
    citations: 8,
    impactFactor: 1.8,
    doi: '10.3991/ijet.v18i05.34567',
    isUGCApproved: true,
    department: 'Computer Science'
  },
  {
    id: '3',
    title: 'Sustainable Development Goals in Indian Higher Education: A Critical Analysis',
    authors: ['Dr. Sunita Devi'],
    journal: 'Journal of Higher Education Policy',
    year: 2023,
    type: 'journal',
    citations: 12,
    impactFactor: 2.5,
    isUGCApproved: true,
    department: 'English'
  }
];

const mockProjects: ResearchProject[] = [
  {
    id: '1',
    title: 'AI-Based Automated Assessment System for Higher Education',
    pi: 'Dr. Rajesh Kumar Sharma',
    coInvestigators: ['Dr. Priya Verma'],
    fundingAgency: 'AICTE',
    amount: 2500000,
    duration: '2023-2025',
    status: 'ongoing',
    department: 'Computer Science',
    year: 2023
  },
  {
    id: '2',
    title: 'Financial Inclusion through Digital Banking in Rural India',
    pi: 'Dr. Amit Patel',
    coInvestigators: ['Prof. Ramesh Gupta'],
    fundingAgency: 'UGC',
    amount: 1800000,
    duration: '2022-2024',
    status: 'ongoing',
    department: 'Commerce',
    year: 2022
  },
  {
    id: '3',
    title: 'Mathematical Modeling of Environmental Pollution',
    pi: 'Dr. Ramesh Gupta',
    coInvestigators: [],
    fundingAgency: 'DST',
    amount: 3200000,
    duration: '2021-2024',
    status: 'completed',
    department: 'Mathematics',
    year: 2021
  }
];

const mockPatents: Patent[] = [
  {
    id: '1',
    title: 'Smart Attendance Management System using Face Recognition',
    inventors: ['Dr. Rajesh Kumar Sharma', 'Dr. Priya Verma'],
    type: 'patent',
    status: 'granted',
    year: 2023,
    number: 'IN 345678',
    department: 'Computer Science'
  },
  {
    id: '2',
    title: 'E-Learning Content Management Platform',
    inventors: ['Dr. Priya Verma'],
    type: 'copyright',
    status: 'granted',
    year: 2023,
    number: 'SW-12345/2023',
    department: 'Computer Science'
  }
];

export function ResearchPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');

  const canManageResearch = user?.role === 'principal' || user?.role === 'iqac_coordinator' || user?.role === 'hod';

  const totalPublications = mockPublications.length;
  const totalProjects = mockProjects.length;
  const totalPatents = mockPatents.length;
  const totalFunding = mockProjects.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Research & Publications</h1>
          <p className="text-muted-foreground mt-1">
            Track faculty research output, funded projects, and intellectual property
          </p>
        </div>
        <div className="flex gap-2">
          {canManageResearch && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Publication
            </Button>
          )}
          <HelpDrawer content={helpContent.research} />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Publications</p>
                <p className="text-2xl font-bold">{totalPublications}</p>
              </div>
              <BookOpen className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Research Projects</p>
                <p className="text-2xl font-bold">{totalProjects}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Patents/IPR</p>
                <p className="text-2xl font-bold">{totalPatents}</p>
              </div>
              <Award className="h-8 w-8 text-amber-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Funding</p>
                <p className="text-2xl font-bold">₹{(totalFunding / 1000000).toFixed(2)}M</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="publications">
        <TabsList>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="projects">Funded Projects</TabsTrigger>
          <TabsTrigger value="patents">Patents & IPR</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Publications Tab */}
        <TabsContent value="publications" className="space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search publications..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <div className="grid gap-4">
            {mockPublications.map((pub) => (
              <Card key={pub.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{pub.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {pub.authors.join(', ')}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge variant="secondary">{pub.journal}</Badge>
                        <Badge variant="outline">{pub.year}</Badge>
                        <Badge variant="outline" className="capitalize">{pub.type}</Badge>
                        {pub.isUGCApproved && (
                          <Badge className="bg-green-100 text-green-800">UGC Approved</Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {pub.impactFactor && (
                        <div className="mb-2">
                          <p className="text-sm text-muted-foreground">Impact Factor</p>
                          <p className="font-bold">{pub.impactFactor}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-muted-foreground">Citations</p>
                        <p className="font-bold">{pub.citations}</p>
                      </div>
                    </div>
                  </div>
                  {pub.doi && (
                    <div className="mt-4 pt-4 border-t flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">DOI:</span>
                      <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-1">
                        {pub.doi}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects" className="space-y-4">
          <div className="grid gap-4">
            {mockProjects.map((project) => (
              <Card key={project.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                      <div className="mt-2 space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Principal Investigator:</span>{' '}
                          <span className="font-medium">{project.pi}</span>
                        </p>
                        {project.coInvestigators.length > 0 && (
                          <p className="text-sm">
                            <span className="text-muted-foreground">Co-Investigators:</span>{' '}
                            <span>{project.coInvestigators.join(', ')}</span>
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <Badge variant="secondary">{project.fundingAgency}</Badge>
                        <Badge variant="outline">{project.department}</Badge>
                        <Badge 
                          variant={project.status === 'completed' ? 'default' : project.status === 'ongoing' ? 'secondary' : 'outline'}
                          className="capitalize"
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Funding Amount</p>
                      <p className="text-2xl font-bold text-primary">₹{(project.amount / 100000).toFixed(2)} Lakhs</p>
                      <p className="text-sm text-muted-foreground mt-1">{project.duration}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Patents Tab */}
        <TabsContent value="patents" className="space-y-4">
          <div className="grid gap-4">
            {mockPatents.map((patent) => (
              <Card key={patent.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{patent.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Inventors: {patent.inventors.join(', ')}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <Badge variant="outline" className="capitalize">{patent.type}</Badge>
                        <Badge 
                          variant={patent.status === 'granted' ? 'default' : 'secondary'}
                          className="capitalize"
                        >
                          {patent.status}
                        </Badge>
                        <Badge variant="outline">{patent.department}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Patent Number</p>
                      <p className="font-bold">{patent.number}</p>
                      <p className="text-sm text-muted-foreground mt-1">{patent.year}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Publication Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { year: '2023', count: 15, target: 12 },
                  { year: '2022', count: 12, target: 10 },
                  { year: '2021', count: 8, target: 8 },
                ].map((year) => (
                  <div key={year.year}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{year.year}</span>
                      <span className="text-muted-foreground">{year.count} publications</span>
                    </div>
                    <Progress value={(year.count / year.target) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Department-wise Research Output
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { dept: 'Computer Science', publications: 25, projects: 3, funding: 52 },
                  { dept: 'Mathematics', publications: 15, projects: 2, funding: 32 },
                  { dept: 'Commerce', publications: 12, projects: 1, funding: 18 },
                  { dept: 'English', publications: 8, projects: 0, funding: 0 },
                ].map((dept) => (
                  <div key={dept.dept} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium">{dept.dept}</span>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{dept.publications} papers</span>
                      <span>{dept.projects} projects</span>
                      <span>₹{dept.funding}L funding</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
