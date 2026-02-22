import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  BarChart3, 
  Users, 
  Shield, 
  Clock,
  Award,
  BookOpen,
  Zap,
  TrendingUp
} from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered SSR Generation',
      description: 'Generate complete Self Study Reports with AI-drafted narratives for all 93+ metrics across 7 criteria.'
    },
    {
      icon: BarChart3,
      title: 'Live CGPA Simulator',
      description: 'Track your projected NAAC grade in real-time as you enter data. Know your score before submission.'
    },
    {
      icon: FileText,
      title: 'Smart Document Vault',
      description: 'AI auto-tags your documents to relevant metrics. Never lose track of supporting evidence.'
    },
    {
      icon: Shield,
      title: 'DVV Response Assistant',
      description: 'Get AI-drafted responses to NAAC deviation reports. Submit accurate clarifications within 7 days.'
    },
    {
      icon: Clock,
      title: 'Deadline Management',
      description: 'Never miss a deadline with automated reminders for AQAR, SSR submission, and DVV responses.'
    },
    {
      icon: Users,
      title: 'Multi-User Collaboration',
      description: 'Assign roles to Principal, IQAC, HODs, and Faculty. Track progress across all committees.'
    }
  ];

  const stats = [
    { value: '150+', label: 'Colleges Using AccredAI' },
    { value: '90%', label: 'Time Saved on Documentation' },
    { value: '3.7+', label: 'Average CGPA Achieved' },
    { value: 'A++', label: 'Highest Grade Attained' }
  ];

  const testimonials = [
    {
      quote: "AccredAI transformed our NAAC journey. We achieved A++ grade in just 3 weeks of preparation.",
      author: "Dr. Rajesh Kumar",
      role: "Principal, St. Xavier's College",
      avatar: "RK"
    },
    {
      quote: "The AI-generated narratives saved us months of work. The CGPA simulator kept us focused on what matters.",
      author: "Prof. Priya Sharma",
      role: "IQAC Coordinator, MIT College",
      avatar: "PS"
    },
    {
      quote: "Document management was a nightmare before. Now everything is organized and auto-tagged.",
      author: "Dr. Amit Patel",
      role: "HOD, Computer Science",
      avatar: "AP"
    }
  ];

  const gradingScale = [
    { grade: 'A++', range: '3.76 – 4.00', status: 'Highest' },
    { grade: 'A+', range: '3.51 – 3.75', status: 'Very High' },
    { grade: 'A', range: '3.26 – 3.50', status: 'High' },
    { grade: 'B++', range: '3.01 – 3.25', status: 'Above Average' },
    { grade: 'B+', range: '2.76 – 3.00', status: 'Average' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Award className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">Darpan AI</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#process" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Process</a>
              <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <Button variant="outline" onClick={() => navigate('/login')}>Sign In</Button>
              <Button onClick={() => navigate('/register')}>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered NAAC Accreditation Platform</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Get NAAC <span className="text-primary">A++ Ready</span> in 3 Weeks
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Transform your NAAC accreditation journey from a 6-month ordeal into a 3-week structured process. 
                AI-generated SSR, live CGPA tracking, and smart document management.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={() => navigate('/register')} className="gap-2">
                  Start Your Journey
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
                  View Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Free 14-day trial</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl blur-2xl" />
              <Card className="relative bg-card/50 backdrop-blur-sm border-2">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Projected CGPA</p>
                        <p className="text-3xl font-bold">3.67</p>
                      </div>
                      <Badge className="bg-green-500/10 text-green-500 border-green-500/20">A+ Grade</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>SSR Completion</span>
                        <span className="font-medium">78%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-[78%] bg-primary rounded-full" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Days to Submission</p>
                        <p className="text-xl font-semibold">147</p>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Metrics Complete</p>
                        <p className="text-xl font-semibold">73/93</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Criterion Progress</p>
                      <div className="flex gap-1">
                        {[90, 80, 82, 75, 81, 85, 88].map((p, i) => (
                          <div key={i} className="flex-1">
                            <div 
                              className="h-8 bg-primary/20 rounded-sm relative overflow-hidden"
                              style={{ opacity: p / 100 }}
                            >
                              <div 
                                className="absolute bottom-0 left-0 right-0 bg-primary rounded-sm"
                                style={{ height: `${p}%` }}
                              />
                            </div>
                            <p className="text-[10px] text-center mt-1 text-muted-foreground">C{i+1}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need for NAAC Accreditation
            </h2>
            <p className="text-muted-foreground">
              A complete suite of tools designed specifically for Indian colleges 
              to streamline the NAAC accreditation process.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-muted/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">The Process</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Three Stages to Accreditation
            </h2>
            <p className="text-muted-foreground">
              Darpan AI guides you through every stage of the accreditation journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'IIQA Submission',
                description: 'Institutional Information for Quality Assessment. Register on NAAC portal and submit basic institutional data.',
                icon: FileText
              },
              {
                step: '02',
                title: 'SSR Preparation',
                description: 'Self Study Report with 7 Criteria, 93+ metrics. AI helps draft narratives and calculate scores.',
                icon: BookOpen
              },
              {
                step: '03',
                title: 'DVV & Peer Visit',
                description: 'Respond to DVV deviations, prepare for peer team visit, and achieve your grade.',
                icon: Award
              }
            ].map((stage, index) => (
              <div key={index} className="relative">
                <div className="bg-card rounded-2xl p-8 border h-full">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-bold text-primary/20">{stage.step}</span>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stage.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{stage.title}</h3>
                  <p className="text-muted-foreground">{stage.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grading Scale Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">NAAC Grading</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Understand the NAAC Grading Scale
              </h2>
              <p className="text-muted-foreground mb-6">
                NAAC awards grades based on CGPA (Cumulative Grade Point Average) 
                calculated across 7 criteria with different weightages.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-medium">Live CGPA Tracking</p>
                    <p className="text-sm text-muted-foreground">Know your grade as you enter data</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-medium">What-If Scenarios</p>
                    <p className="text-sm text-muted-foreground">See how improvements affect your grade</p>
                  </div>
                </div>
              </div>
            </div>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">NAAC Grading Scale</h3>
                <div className="space-y-3">
                  {gradingScale.map((grade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant={index === 0 ? 'default' : 'secondary'}
                          className={index === 0 ? 'bg-green-500' : ''}
                        >
                          {grade.grade}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{grade.range}</span>
                      </div>
                      <span className="text-sm">{grade.status}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-muted/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted by 150+ Colleges Across India
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex-1">
                    <p className="text-muted-foreground italic mb-6">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Achieve Your NAAC Grade?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Join 150+ colleges already using Darpan AI to streamline their
                NAAC accreditation journey. Start your free trial today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  onClick={() => navigate('/register')}
                  className="gap-2"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => navigate('/login')}
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Schedule Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Award className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">Darpan AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered platform for NAAC accreditation. 
                Helping Indian colleges achieve their true potential.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">Integrations</a></li>
                <li><a href="#" className="hover:text-foreground">Updates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Support</a></li>
                <li><a href="#" className="hover:text-foreground">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2024 Darpan AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
