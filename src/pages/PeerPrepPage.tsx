import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { 
  MessageSquare, 
  CheckSquare, 
  Presentation,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Users,
  Building2,
  BookOpen,
  Download
} from 'lucide-react';

const mockQuestions = [
  {
    id: 1,
    question: 'Please elaborate on the initiatives taken by your institution to encourage interdisciplinary learning as per KI 1.3...',
    criterion: 'Criterion 1',
    difficulty: 'medium'
  },
  {
    id: 2,
    question: 'How does your institution ensure the quality of teaching-learning processes?',
    criterion: 'Criterion 2',
    difficulty: 'high'
  },
  {
    id: 3,
    question: 'What measures have been taken for the professional development of faculty?',
    criterion: 'Criterion 2',
    difficulty: 'medium'
  },
  {
    id: 4,
    question: 'Describe your institution\'s research output and funding mechanisms.',
    criterion: 'Criterion 3',
    difficulty: 'high'
  },
  {
    id: 5,
    question: 'How do you ensure adequate infrastructure for all academic programs?',
    criterion: 'Criterion 4',
    difficulty: 'low'
  }
];

const physicalChecklist = [
  { category: 'Library', items: [
    { name: 'Library readiness', status: 'complete' },
    { name: 'Digital resources access', status: 'complete' },
    { name: 'Reading room facilities', status: 'complete' }
  ]},
  { category: 'Laboratories', items: [
    { name: 'Lab equipment inventory', status: 'complete' },
    { name: 'Safety measures', status: 'complete' },
    { name: 'Maintenance records', status: 'partial' }
  ]},
  { category: 'IT Infrastructure', items: [
    { name: 'Smart classroom count', status: 'partial' },
    { name: 'Computer lab facilities', status: 'complete' },
    { name: 'Internet connectivity', status: 'complete' }
  ]},
  { category: 'Campus', items: [
    { name: 'Signage & display boards', status: 'missing' },
    { name: 'Student feedback mechanism visible', status: 'complete' },
    { name: 'Parking facilities', status: 'complete' }
  ]}
];

export function PeerPrepPage() {
  const [activeTab, setActiveTab] = useState('mock');
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleSubmitAnswer = async () => {
    setIsEvaluating(true);
    // Simulate AI evaluation
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFeedback({
      score: 8,
      maxScore: 10,
      strengths: ['Good coverage of initiatives', 'Mentioned specific programs'],
      improvements: ['Add quantitative data', 'Include student outcomes'],
      suggestion: 'Consider adding specific numbers like "50 students participated" to strengthen your answer.'
    });
    setIsEvaluating(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'partial':
        return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case 'missing':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const completedCount = physicalChecklist.flatMap(c => c.items).filter(i => i.status === 'complete').length;
  const totalCount = physicalChecklist.flatMap(c => c.items).length;
  const completionPercentage = (completedCount / totalCount) * 100;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Peer Team Preparation</h1>
          <p className="text-muted-foreground">
            Prepare for the NAAC peer team visit with mock assessments and checklists
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="mock">
            <MessageSquare className="h-4 w-4 mr-2" />
            Mock Q&A
          </TabsTrigger>
          <TabsTrigger value="checklist">
            <CheckSquare className="h-4 w-4 mr-2" />
            Physical Checklist
          </TabsTrigger>
          <TabsTrigger value="presentation">
            <Presentation className="h-4 w-4 mr-2" />
            Presentation Pack
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mock" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Questions List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  AI-Generated Questions
                </CardTitle>
                <CardDescription>
                  Practice with questions similar to what peer team might ask
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[500px] overflow-auto">
                  {mockQuestions.map((q) => (
                    <div 
                      key={q.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedQuestion?.id === q.id ? 'border-primary bg-primary/5' : 'hover:bg-accent'
                      }`}
                      onClick={() => {
                        setSelectedQuestion(q);
                        setFeedback(null);
                        setAnswer('');
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{q.question}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">{q.criterion}</Badge>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${
                                q.difficulty === 'high' ? 'text-red-500' : 
                                q.difficulty === 'medium' ? 'text-amber-500' : 'text-green-500'
                              }`}
                            >
                              {q.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Answer Section */}
            <Card>
              <CardHeader>
                <CardTitle>Your Response</CardTitle>
                <CardDescription>
                  {selectedQuestion 
                    ? 'Practice your answer and get AI feedback'
                    : 'Select a question to start practicing'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedQuestion ? (
                  <div className="space-y-4">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-medium mb-1">Question:</p>
                      <p className="text-sm text-muted-foreground">{selectedQuestion.question}</p>
                    </div>

                    <Textarea
                      placeholder="Type your answer here..."
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      className="min-h-[200px]"
                    />

                    <Button 
                      onClick={handleSubmitAnswer}
                      disabled={!answer.trim() || isEvaluating}
                      className="w-full"
                    >
                      {isEvaluating ? (
                        <>
                          <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                          Evaluating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Get AI Feedback
                        </>
                      )}
                    </Button>

                    {feedback && (
                      <div className="space-y-3 p-4 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Score</span>
                          <span className={`text-lg font-bold ${
                            feedback.score >= 8 ? 'text-green-500' : 
                            feedback.score >= 6 ? 'text-amber-500' : 'text-red-500'
                          }`}>
                            {feedback.score}/{feedback.maxScore}
                          </span>
                        </div>
                        
                        <div>
                          <p className="text-sm font-medium mb-1">Strengths:</p>
                          <ul className="text-sm text-muted-foreground list-disc list-inside">
                            {feedback.strengths.map((s: string, i: number) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-1">Areas for Improvement:</p>
                          <ul className="text-sm text-muted-foreground list-disc list-inside">
                            {feedback.improvements.map((imp: string, i: number) => (
                              <li key={i}>{imp}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded p-3">
                          <p className="text-sm text-amber-800">
                            <Sparkles className="h-4 w-4 inline mr-1" />
                            {feedback.suggestion}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4" />
                    <p>Select a question from the list to start practicing</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Physical Infrastructure Checklist
                  </CardTitle>
                  <CardDescription>
                    Ensure all physical requirements are ready for peer team visit
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Completion</p>
                  <div className="flex items-center gap-3">
                    <Progress value={completionPercentage} className="w-32 h-2" />
                    <span className="font-medium">{Math.round(completionPercentage)}%</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {physicalChecklist.map((category) => (
                  <div key={category.category}>
                    <h3 className="font-medium mb-3">{category.category}</h3>
                    <div className="space-y-2">
                      {category.items.map((item, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            {getStatusIcon(item.status)}
                            <span className={item.status === 'missing' ? 'text-muted-foreground' : ''}>
                              {item.name}
                            </span>
                          </div>
                          <Badge 
                            variant={item.status === 'complete' ? 'outline' : 'secondary'}
                            className={item.status === 'complete' ? 'text-green-500' : item.status === 'partial' ? 'text-amber-500' : 'text-red-500'}
                          >
                            {item.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Document Readiness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    'SSR hard copy (5 sets)',
                    'Supporting evidence binders',
                    'Faculty profile booklets',
                    'Annual reports (5 years)',
                    'Audit reports',
                    'IQAC minutes book'
                  ].map((doc, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Team Preparation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    'Principal briefing completed',
                    'IQAC coordinator prepared',
                    'HODs aware of their criteria',
                    'Faculty orientation done',
                    'Student representatives briefed',
                    'Support staff informed'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="presentation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Presentation className="h-5 w-5" />
                Presentation Pack Generator
              </CardTitle>
              <CardDescription>
                AI-generated presentation highlighting institutional strengths
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="border-dashed">
                    <CardContent className="p-6 text-center">
                      <Presentation className="h-10 w-10 mx-auto text-primary mb-3" />
                      <p className="font-medium">Institutional Overview</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        10-slide introduction
                      </p>
                      <Button variant="outline" className="mt-4 w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-dashed">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-10 w-10 mx-auto text-primary mb-3" />
                      <p className="font-medium">Best Practices</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Criterion 7 highlights
                      </p>
                      <Button variant="outline" className="mt-4 w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-dashed">
                    <CardContent className="p-6 text-center">
                      <Sparkles className="h-10 w-10 mx-auto text-primary mb-3" />
                      <p className="font-medium">Complete Pack</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        All presentations + handouts
                      </p>
                      <Button className="mt-4 w-full">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate All
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-medium mb-2">Presentation Tips</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Keep the institutional presentation under 15 minutes</li>
                    <li>Focus on unique strengths and best practices</li>
                    <li>Have data ready to support all claims</li>
                    <li>Ensure all committee heads are prepared to present their criteria</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
