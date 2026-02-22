import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuthStore } from '@/store';
import { 
  Users, 
  Mail, 
  Shield, 
  UserCheck,
  Search,
  UserPlus
} from 'lucide-react';

const roles = [
  { value: 'principal', label: 'Principal', description: 'Full access to all features' },
  { value: 'iqac_coordinator', label: 'IQAC Coordinator', description: 'Can manage criteria and generate reports' },
  { value: 'hod', label: 'HOD', description: 'Can edit assigned criterion data' },
  { value: 'faculty', label: 'Faculty', description: 'Can input data and upload documents' },
  { value: 'accountant', label: 'Accountant', description: 'Can manage financial data' },
  { value: 'cas_admin', label: 'CAS Admin', description: 'Can manage documents and profile' }
];

const demoUsers = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    email: 'principal@college.edu.in',
    role: 'principal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=principal',
    status: 'active',
    lastActive: '2 minutes ago'
  },
  {
    id: '2',
    name: 'Prof. Priya Sharma',
    email: 'iqac@college.edu.in',
    role: 'iqac_coordinator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=iqac',
    status: 'active',
    lastActive: '5 minutes ago'
  },
  {
    id: '3',
    name: 'Dr. Amit Patel',
    email: 'hod.cse@college.edu.in',
    role: 'hod',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hod1',
    status: 'active',
    lastActive: '1 hour ago'
  },
  {
    id: '4',
    name: 'Ms. Sunita Verma',
    email: 'accountant@college.edu.in',
    role: 'accountant',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=accountant',
    status: 'inactive',
    lastActive: '3 days ago'
  }
];

export function UsersPage() {
  const { user } = useAuthStore();
  const [users, setUsers] = useState(demoUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    criterion_assigned: [] as number[]
  });

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      principal: 'bg-purple-500',
      iqac_coordinator: 'bg-blue-500',
      hod: 'bg-green-500',
      faculty: 'bg-amber-500',
      accountant: 'bg-pink-500',
      cas_admin: 'bg-gray-500'
    };
    const roleLabel = roles.find(r => r.value === role)?.label || role;
    return <Badge className={`${colors[role] || 'bg-gray-500'} text-white`}>{roleLabel}</Badge>;
  };

  const handleInviteUser = async () => {
    const invitedUser = {
      id: `new-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newUser.email}`,
      status: 'pending',
      lastActive: 'Never'
    };
    setUsers([...users, invitedUser]);
    setInviteDialogOpen(false);
    setNewUser({ name: '', email: '', role: '', criterion_assigned: [] });
  };

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    pending: users.filter(u => u.status === 'pending').length,
    inactive: users.filter(u => u.status === 'inactive').length
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground">
            Manage team members and their roles for NAAC accreditation
          </p>
        </div>
        <Button onClick={() => setInviteDialogOpen(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Invite User
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Users className="h-8 w-8 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-green-500">{stats.active}</p>
            </div>
            <UserCheck className="h-8 w-8 text-green-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-amber-500">{stats.pending}</p>
            </div>
            <Mail className="h-8 w-8 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Admins</p>
              <p className="text-2xl font-bold text-purple-500">
                {users.filter(u => u.role === 'principal' || u.role === 'iqac_coordinator').length}
              </p>
            </div>
            <Shield className="h-8 w-8 text-purple-500" />
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredUsers.map((u) => (
              <div 
                key={u.id} 
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={u.avatar} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {u.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{u.name}</p>
                    {u.id === user?.id && (
                      <Badge variant="outline" className="text-xs">You</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{u.email}</p>
                </div>

                <div className="flex items-center gap-4">
                  {getRoleBadge(u.role)}
                  <Badge variant={u.status === 'active' ? 'outline' : 'secondary'} className={u.status === 'active' ? 'text-green-500' : ''}>
                    {u.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground w-24">
                    {u.lastActive}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Role Permissions Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
          <CardDescription>
            Understanding access levels for each role
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {roles.map((role) => (
              <div key={role.value} className="flex items-start gap-3 p-4 border rounded-lg">
                <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{role.label}</p>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invite User Dialog */}
      <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>
              Send an invitation to join your NAAC accreditation team
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input
                placeholder="Enter full name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Email Address *</Label>
              <Input
                type="email"
                placeholder="name@college.edu.in"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Role *</Label>
              <Select 
                value={newUser.role} 
                onValueChange={(v) => setNewUser({ ...newUser, role: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(r => (
                    <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {newUser.role === 'hod' && (
              <div className="space-y-2">
                <Label>Assign Criterion(s)</Label>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map(c => (
                    <Badge 
                      key={c} 
                      variant={newUser.criterion_assigned.includes(c) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => {
                        if (newUser.criterion_assigned.includes(c)) {
                          setNewUser({
                            ...newUser,
                            criterion_assigned: newUser.criterion_assigned.filter(id => id !== c)
                          });
                        } else {
                          setNewUser({
                            ...newUser,
                            criterion_assigned: [...newUser.criterion_assigned, c]
                          });
                        }
                      }}
                    >
                      C{c}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setInviteDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleInviteUser}
                disabled={!newUser.name || !newUser.email || !newUser.role}
              >
                <Mail className="h-4 w-4 mr-2" />
                Send Invitation
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
