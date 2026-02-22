import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  Monitor, 
  BookOpen, 
  FlaskConical,
  Dumbbell,
  Wifi,
  Users,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Plus,
  Upload,
  TrendingUp,
  Calendar,
  FileText
} from 'lucide-react';
import { useAuthStore } from '@/store';
import { HelpDrawer } from '@/components/help/HelpDrawer';
import { helpContent } from '@/api/demoApi';

interface InfrastructureItem {
  id: string;
  name: string;
  category: 'classroom' | 'lab' | 'library' | 'sports' | 'it' | 'amenities';
  capacity?: number;
  area?: number;
  status: 'excellent' | 'good' | 'adequate' | 'needs_repair';
  lastInspection: string;
  nextInspection: string;
  documents: string[];
  description?: string;
}

interface ITAsset {
  id: string;
  name: string;
  type: 'computer' | 'server' | 'network' | 'software';
  count: number;
  working: number;
  location: string;
  purchaseYear: number;
}

const mockInfrastructure: InfrastructureItem[] = [
  {
    id: '1',
    name: 'Main Auditorium',
    category: 'amenities',
    capacity: 500,
    area: 2500,
    status: 'excellent',
    lastInspection: '2024-01-15',
    nextInspection: '2024-07-15',
    documents: ['inspection_2024.pdf'],
    description: 'Fully air-conditioned with AV equipment'
  },
  {
    id: '2',
    name: 'Computer Lab 1',
    category: 'lab',
    capacity: 60,
    area: 1200,
    status: 'good',
    lastInspection: '2023-12-10',
    nextInspection: '2024-06-10',
    documents: ['lab_report.pdf'],
    description: '60 high-performance workstations'
  },
  {
    id: '3',
    name: 'Central Library',
    category: 'library',
    capacity: 200,
    area: 5000,
    status: 'good',
    lastInspection: '2024-02-01',
    nextInspection: '2024-08-01',
    documents: ['library_audit.pdf'],
    description: 'Digital library with 50,000+ books'
  },
  {
    id: '4',
    name: 'Chemistry Lab',
    category: 'lab',
    capacity: 40,
    area: 800,
    status: 'adequate',
    lastInspection: '2023-11-20',
    nextInspection: '2024-05-20',
    documents: ['safety_report.pdf'],
    description: 'Needs equipment upgrade'
  },
  {
    id: '5',
    name: 'Sports Complex',
    category: 'sports',
    area: 15000,
    status: 'excellent',
    lastInspection: '2024-01-05',
    nextInspection: '2024-07-05',
    documents: ['sports_facility.pdf'],
    description: 'Indoor and outdoor sports facilities'
  }
];

const mockITAssets: ITAsset[] = [
  { id: '1', name: 'Desktop Computers', type: 'computer', count: 250, working: 245, location: 'Various Labs', purchaseYear: 2022 },
  { id: '2', name: 'Laptops', type: 'computer', count: 50, working: 48, location: 'Faculty', purchaseYear: 2023 },
  { id: '3', name: 'Servers', type: 'server', count: 5, working: 5, location: 'Server Room', purchaseYear: 2022 },
  { id: '4', name: 'Network Switches', type: 'network', count: 20, working: 20, location: 'Campus Wide', purchaseYear: 2023 },
  { id: '5', name: 'WiFi Access Points', type: 'network', count: 45, working: 43, location: 'Campus Wide', purchaseYear: 2023 },
  { id: '6', name: 'Library Management Software', type: 'software', count: 1, working: 1, location: 'Library', purchaseYear: 2022 },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'excellent': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    case 'good': return <CheckCircle2 className="h-5 w-5 text-blue-500" />;
    case 'adequate': return <AlertTriangle className="h-5 w-5 text-amber-500" />;
    case 'needs_repair': return <XCircle className="h-5 w-5 text-red-500" />;
    default: return null;
  }
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, string> = {
    excellent: 'bg-green-100 text-green-800',
    good: 'bg-blue-100 text-blue-800',
    adequate: 'bg-amber-100 text-amber-800',
    needs_repair: 'bg-red-100 text-red-800'
  };
  return variants[status] || 'bg-gray-100 text-gray-800';
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'classroom': return Building2;
    case 'lab': return FlaskConical;
    case 'library': return BookOpen;
    case 'sports': return Dumbbell;
    case 'it': return Monitor;
    default: return Building2;
  }
};

export function InfrastructurePage() {
  const { user } = useAuthStore();

  const canManageInfrastructure = user?.role === 'principal' || user?.role === 'iqac_coordinator';

  const totalArea = mockInfrastructure.reduce((sum, item) => sum + (item.area || 0), 0);
  const totalCapacity = mockInfrastructure.reduce((sum, item) => sum + (item.capacity || 0), 0);
  const excellentCount = mockInfrastructure.filter(i => i.status === 'excellent').length;
  const needsRepairCount = mockInfrastructure.filter(i => i.status === 'needs_repair').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Infrastructure Audit</h1>
          <p className="text-muted-foreground mt-1">
            Monitor physical infrastructure, facilities, and IT assets
          </p>
        </div>
        <div className="flex gap-2">
          {canManageInfrastructure && (
            <>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Upload Documents
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Facility
              </Button>
            </>
          )}
          <HelpDrawer content={helpContent.infrastructure} />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Built-up Area</p>
                <p className="text-2xl font-bold">{(totalArea / 1000).toFixed(1)}K</p>
                <p className="text-xs text-muted-foreground">sq. ft.</p>
              </div>
              <Building2 className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Capacity</p>
                <p className="text-2xl font-bold">{totalCapacity}+</p>
                <p className="text-xs text-muted-foreground">seats</p>
              </div>
              <Users className="h-8 w-8 text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Excellent Condition</p>
                <p className="text-2xl font-bold">{excellentCount}</p>
                <p className="text-xs text-muted-foreground">facilities</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Needs Attention</p>
                <p className="text-2xl font-bold">{needsRepairCount}</p>
                <p className="text-xs text-muted-foreground">facilities</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-amber-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="facilities">
        <TabsList>
          <TabsTrigger value="facilities">Facilities</TabsTrigger>
          <TabsTrigger value="it-assets">IT Assets</TabsTrigger>
          <TabsTrigger value="library">Library</TabsTrigger>
          <TabsTrigger value="inspections">Inspections</TabsTrigger>
        </TabsList>

        {/* Facilities Tab */}
        <TabsContent value="facilities" className="space-y-4">
          <div className="grid gap-4">
            {mockInfrastructure.map((item) => {
              const Icon = getCategoryIcon(item.category);
              return (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <Badge className={`capitalize ${getStatusBadge(item.status)}`}>
                              {item.status.replace('_', ' ')}
                            </Badge>
                            <Badge variant="outline" className="capitalize">{item.category}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusIcon(item.status)}
                        <div className="mt-2 text-sm text-muted-foreground">
                          {item.area && <p>{item.area} sq.ft.</p>}
                          {item.capacity && <p>Capacity: {item.capacity}</p>}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Last Inspection: {new Date(item.lastInspection).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        {item.documents.length} documents
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* IT Assets Tab */}
        <TabsContent value="it-assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                IT Infrastructure Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockITAssets.map((asset) => (
                  <div key={asset.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{asset.name}</h4>
                        <p className="text-sm text-muted-foreground">{asset.location} • Purchased {asset.purchaseYear}</p>
                      </div>
                      <Badge variant="outline" className="capitalize">{asset.type}</Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Working Condition</span>
                          <span className="font-medium">{asset.working}/{asset.count}</span>
                        </div>
                        <Progress value={(asset.working / asset.count) * 100} className="h-2" />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">{Math.round((asset.working / asset.count) * 100)}%</p>
                        <p className="text-xs text-muted-foreground">operational</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <Wifi className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-3xl font-bold">1 Gbps</p>
                <p className="text-sm text-muted-foreground">Internet Bandwidth</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Monitor className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <p className="text-3xl font-bold">300+</p>
                <p className="text-sm text-muted-foreground">Computers</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <p className="text-3xl font-bold">1:3</p>
                <p className="text-sm text-muted-foreground">Computer-Student Ratio</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Library Tab */}
        <TabsContent value="library" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-3xl font-bold">52,000+</p>
                <p className="text-sm text-muted-foreground">Total Volumes</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <FileText className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <p className="text-3xl font-bold">120+</p>
                <p className="text-sm text-muted-foreground">Journal Subscriptions</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Monitor className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <p className="text-3xl font-bold">15,000+</p>
                <p className="text-sm text-muted-foreground">E-Books & E-Journals</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Library Facilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { name: 'Reading Hall', capacity: 150, area: 3000 },
                  { name: 'Reference Section', capacity: 50, area: 800 },
                  { name: 'Digital Library', capacity: 40, area: 600 },
                  { name: 'Periodical Section', capacity: 30, area: 400 },
                ].map((facility) => (
                  <div key={facility.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{facility.name}</h4>
                      <p className="text-sm text-muted-foreground">Capacity: {facility.capacity}</p>
                    </div>
                    <Badge variant="outline">{facility.area} sq.ft.</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Inspections Tab */}
        <TabsContent value="inspections" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Inspections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockInfrastructure
                  .filter(item => new Date(item.nextInspection) > new Date())
                  .sort((a, b) => new Date(a.nextInspection).getTime() - new Date(b.nextInspection).getTime())
                  .map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          {getCategoryIcon(item.category) && <Building2 className="h-5 w-5 text-primary" />}
                        </div>
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">Next Inspection: {new Date(item.nextInspection).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Schedule</Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
