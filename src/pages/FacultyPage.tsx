import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Search, 
  GraduationCap, 
  BookOpen, 
  Award,
  FileText,
  TrendingUp,
  Building2,
  Mail,
  Phone,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { helpContent } from '@/api/demoApi';

interface FacultyProfile {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  specialization: string;
  experience: number;
  email: string;
  phone: string;
  publications: number;
  patents: number;
  projects: number;
  conferences: number;
  isPhD: boolean;
  isNETSET: boolean;
  joinDate: string;
  image?: string;
}

const mockFaculty: FacultyProfile[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar Sharma',
    designation: 'Professor & HOD',
    department: 'Computer Science',
    qualification: 'Ph.D. in Computer Science',
    specialization: 'Artificial Intelligence, Machine Learning',
    experience: 18,
    email: 'rajesh.sharma@college.edu',
    phone: '+91 98765 43210',
    publications: 45,
    patents: 2,
    projects: 8,
    conferences: 32,
    isPhD: true,
    isNETSET: true,
    joinDate: '2006-06-15'
  },
  {
    id: '2',
    name: 'Dr. Priya Verma',
    designation: 'Associate Professor',
    department: 'Computer Science',
    qualification: 'Ph.D. in Information Technology',
    specialization: 'Data Science, Big Data Analytics',
    experience: 12,
    email: 'priya.verma@college.edu',
    phone: '+91 98765 43211',
    publications: 28,
    patents: 1,
    projects: 5,
    conferences: 18,
    isPhD: true,
    isNETSET: true,
    joinDate: '2012-07-01'
  },
  {
    id: '3',
    name: 'Prof. Amit Patel',
    designation: 'Assistant Professor',
    department: 'Commerce',
    qualification: 'M.Com, MBA',
    specialization: 'Financial Accounting, Taxation',
    experience: 8,
    email: 'amit.patel@college.edu',
    phone: '+91 98765 43212',
    publications: 12,
    patents: 0,
    projects: 3,
    conferences: 8,
    isPhD: false,
    isNETSET: true,
    joinDate: '2016-06-01'
  },
  {
    id: '4',
    name: 'Dr. Sunita Devi',
    designation: 'Professor',
    department: 'English',
    qualification: 'Ph.D. in English Literature',
    specialization: 'Contemporary Indian Literature',
    experience: 20,
    email: 'sunita.devi@college.edu',
    phone: '+91 98765 43213',
    publications: 35,
    patents: 0,
    projects: 6,
    conferences: 25,
    isPhD: true,
    isNETSET: true,
    joinDate: '2004-06-15'
  },
  {
    id: '5',
    name: 'Dr. Ramesh Gupta',
    designation: 'Associate Professor',
    department: 'Mathematics',
    qualification: 'Ph.D. in Applied Mathematics',
    specialization: 'Operations Research, Statistics',
    experience: 15,
    email: 'ramesh.gupta@college.edu',
    phone: '+91 98765 43214',
    publications: 38,
    patents: 1,
    projects: 7,
    conferences: 22,
    isPhD: true,
    isNETSET: true,
    joinDate: '2009-06-01'
  }
];

const departmentStats = [
  { name: 'Computer Science', count: 12, phdPercentage: 75 },
  { name: 'Commerce', count: 8, phdPercentage: 50 },
  { name: 'English', count: 6, phdPercentage: 67 },
  { name: 'Mathematics', count: 5, phdPercentage: 80 },
];

export function FacultyPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  const canManageFaculty = user?.role === 'principal' || user?.role === 'iqac_coordinator' || user?.role === 'hod';

  const filteredFaculty = mockFaculty.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faculty.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faculty.designation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'all' || faculty.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const totalFaculty = mockFaculty.length;
  const phdHolders = mockFaculty.filter(f => f.isPhD).length;
  const totalPublications = mockFaculty.reduce((sum, f) => sum + f.publications, 0);
  const totalPatents = mockFaculty.reduce((sum, f) => sum + f.patents, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Faculty Profiles</h1>
          <p className="text-muted-foreground mt-1">
            Manage faculty information, qualifications, and research contributions
          </p>
        </div>
        <div className="flex gap-2">
          {canManageFaculty && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Faculty
            </Button>
          )}
          <HelpDrawer content={helpContent.faculty} />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Faculty</p>
                <p className="text-2xl font-bold">{totalFaculty}</p>
              </div>
              <Users className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ph.D. Holders</p>
                <p className="text-2xl font-bold">{phdHolders}</p>
                <p className="text-xs text-muted-foreground">({Math.round((phdHolders/totalFaculty)*100)}%)</p>
              </div>
              <GraduationCap className="h-8 w-8 text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Publications</p>
                <p className="text-2xl font-bold">{totalPublications}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Patents Filed</p>
                <p className="text-2xl font-bold">{totalPatents}</p>
              </div>
              <Award className="h-8 w-8 text-amber-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="directory" className="space-y-4">
        <TabsList>
          <TabsTrigger value="directory">Faculty Directory</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="research">Research Output</TabsTrigger>
        </TabsList>

        {/* Directory Tab */}
        <TabsContent value="directory" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search faculty by name, department, or designation..."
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

          {/* Faculty Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredFaculty.map((faculty) => (
              <Card key={faculty.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-xl font-bold">{faculty.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{faculty.name}</h3>
                      <p className="text-sm text-muted-foreground">{faculty.designation}</p>
                      <Badge variant="secondary" className="mt-1">{faculty.department}</Badge>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{faculty.qualification}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{faculty.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground truncate">{faculty.email}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t grid grid-cols-4 gap-2 text-center">
                    <div>
                      <p className="text-lg font-bold">{faculty.publications}</p>
                      <p className="text-xs text-muted-foreground">Papers</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold">{faculty.patents}</p>
                      <p className="text-xs text-muted-foreground">Patents</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold">{faculty.projects}</p>
                      <p className="text-xs text-muted-foreground">Projects</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold">{faculty.conferences}</p>
                      <p className="text-xs text-muted-foreground">Conf.</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    {faculty.isPhD && <Badge variant="outline" className="text-xs">Ph.D.</Badge>}
                    {faculty.isNETSET && <Badge variant="outline" className="text-xs">NET/SET</Badge>}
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
                  <Building2 className="h-5 w-5" />
                  Department-wise Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {departmentStats.map((dept) => (
                  <div key={dept.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{dept.name}</span>
                      <span className="text-sm text-muted-foreground">{dept.count} faculty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={(dept.count / 12) * 100} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground w-12">{dept.phdPercentage}% Ph.D.</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Qualification Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    <span className="text-sm">Ph.D. Holders</span>
                  </div>
                  <Badge variant="secondary">{phdHolders} ({Math.round((phdHolders/totalFaculty)*100)}%)</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-sm">NET/SET Qualified</span>
                  </div>
                  <Badge variant="secondary">{mockFaculty.filter(f => f.isNETSET).length}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-primary" />
                    <span className="text-sm">Avg. Experience</span>
                  </div>
                  <Badge variant="secondary">{(mockFaculty.reduce((sum, f) => sum + f.experience, 0) / totalFaculty).toFixed(1)} years</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span className="text-sm">Avg. Publications/Faculty</span>
                  </div>
                  <Badge variant="secondary">{(totalPublications / totalFaculty).toFixed(1)}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Research Tab */}
        <TabsContent value="research" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Research Output Summary</CardTitle>
              <CardDescription>Aggregate faculty research contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="p-4 border rounded-lg text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-3xl font-bold">{totalPublications}</p>
                  <p className="text-sm text-muted-foreground">Total Publications</p>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <Award className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-3xl font-bold">{totalPatents}</p>
                  <p className="text-sm text-muted-foreground">Patents Filed</p>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-3xl font-bold">{mockFaculty.reduce((sum, f) => sum + f.projects, 0)}</p>
                  <p className="text-sm text-muted-foreground">Research Projects</p>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 text-amber-500" />
                  <p className="text-3xl font-bold">{mockFaculty.reduce((sum, f) => sum + f.conferences, 0)}</p>
                  <p className="text-sm text-muted-foreground">Conference Presentations</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
