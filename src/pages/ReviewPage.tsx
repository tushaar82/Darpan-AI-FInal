import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  X,
  ThumbsUp,
  Reply,
  MoreHorizontal,
  Filter,
  Clock,
  Users,
  FileText,
  AlertCircle,
  CheckCheck,
  CornerDownRight,
  Edit3,
  Trash2,
  Flag
} from 'lucide-react';

type ReviewStatus = 'pending' | 'in_review' | 'approved' | 'rejected' | 'needs_revision';
type CommentType = 'comment' | 'approval' | 'revision' | 'mention';

interface Comment {
  id: string;
  parentId?: string;
  author: {
    id: string;
    name: string;
    role: string;
    avatar?: string;
  };
  content: string;
  type: CommentType;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies: Comment[];
  mentions: string[];
  resolved: boolean;
  highlightedText?: string;
}

interface ReviewItem {
  id: string;
  type: 'narrative' | 'metric' | 'document';
  title: string;
  entityId: string;
  entityName: string;
  criterion: number;
  submittedBy: {
    name: string;
    avatar?: string;
  };
  submittedAt: string;
  status: ReviewStatus;
  reviewers: string[];
  comments: Comment[];
  version: number;
}

const mockReviewItems: ReviewItem[] = [
  {
    id: 'r1',
    type: 'narrative',
    title: 'Review: Metric 2.4.2 Narrative',
    entityId: 'm-2.4.2',
    entityName: 'Metric 2.4.2 - Pass Percentage',
    criterion: 2,
    submittedBy: { name: 'Prof. Priya Sharma' },
    submittedAt: '2024-02-22T10:00:00Z',
    status: 'in_review',
    reviewers: ['Dr. Rajesh Kumar', 'Dr. Amit Patel'],
    version: 3,
    comments: [
      {
        id: 'c1',
        author: { id: 'u1', name: 'Dr. Rajesh Kumar', role: 'Principal' },
        content: 'Great work on this narrative! The data presentation is clear. However, I suggest adding more context about the improvement strategies implemented.',
        type: 'comment',
        timestamp: '2024-02-22T11:30:00Z',
        likes: 2,
        isLiked: true,
        mentions: [],
        resolved: false,
        replies: [
          {
            id: 'c1-1',
            parentId: 'c1',
            author: { id: 'u2', name: 'Prof. Priya Sharma', role: 'IQAC Coordinator' },
            content: 'Thanks for the feedback! I\'ll add a section on improvement strategies.',
            type: 'comment',
            timestamp: '2024-02-22T12:00:00Z',
            likes: 0,
            isLiked: false,
            mentions: [],
            resolved: false,
            replies: []
          }
        ]
      },
      {
        id: 'c2',
        author: { id: 'u3', name: 'Dr. Amit Patel', role: 'HOD' },
        content: 'The 5-year trend data needs verification. Can you cross-check with the examination section?',
        type: 'revision',
        timestamp: '2024-02-22T13:15:00Z',
        likes: 1,
        isLiked: false,
        mentions: [],
        resolved: false,
        replies: []
      }
    ]
  },
  {
    id: 'r2',
    type: 'document',
    title: 'Review: Faculty List 2024',
    entityId: 'doc-123',
    entityName: 'Faculty_List_2024.pdf',
    criterion: 2,
    submittedBy: { name: 'Dr. Amit Patel' },
    submittedAt: '2024-02-21T16:00:00Z',
    status: 'approved',
    reviewers: ['Dr. Rajesh Kumar'],
    version: 2,
    comments: [
      {
        id: 'c3',
        author: { id: 'u1', name: 'Dr. Rajesh Kumar', role: 'Principal' },
        content: 'Document verified and approved. All faculty credentials are in order.',
        type: 'approval',
        timestamp: '2024-02-21T18:00:00Z',
        likes: 3,
        isLiked: true,
        mentions: [],
        resolved: true,
        replies: []
      }
    ]
  },
  {
    id: 'r3',
    type: 'metric',
    title: 'Review: Research Publications Data',
    entityId: 'm-3.4.1',
    entityName: 'Metric 3.4.1 - Research Publications',
    criterion: 3,
    submittedBy: { name: 'Dr. Sunita Verma' },
    submittedAt: '2024-02-20T14:00:00Z',
    status: 'needs_revision',
    reviewers: ['Prof. Priya Sharma', 'Dr. Rajesh Kumar'],
    version: 1,
    comments: [
      {
        id: 'c4',
        author: { id: 'u2', name: 'Prof. Priya Sharma', role: 'IQAC Coordinator' },
        content: '@Dr. Rajesh Kumar We need to include the recent IEEE publications from the CS department.',
        type: 'mention',
        timestamp: '2024-02-20T15:30:00Z',
        likes: 0,
        isLiked: false,
        mentions: ['Dr. Rajesh Kumar'],
        resolved: false,
        replies: []
      },
      {
        id: 'c5',
        author: { id: 'u1', name: 'Dr. Rajesh Kumar', role: 'Principal' },
        content: 'Please update with Q4 2023 publications and ensure all Scopus indexing details are accurate.',
        type: 'revision',
        timestamp: '2024-02-21T09:00:00Z',
        likes: 1,
        isLiked: false,
        mentions: [],
        resolved: false,
        replies: []
      }
    ]
  }
];

const statusConfig: Record<ReviewStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  pending: { label: 'Pending Review', color: 'bg-amber-500', icon: Clock },
  in_review: { label: 'In Review', color: 'bg-blue-500', icon: MessageSquare },
  approved: { label: 'Approved', color: 'bg-green-500', icon: CheckCircle2 },
  rejected: { label: 'Rejected', color: 'bg-red-500', icon: X },
  needs_revision: { label: 'Needs Revision', color: 'bg-orange-500', icon: Edit3 }
};

const commentTypeConfig: Record<CommentType, { color: string; icon: typeof MessageSquare }> = {
  comment: { color: 'bg-blue-500', icon: MessageSquare },
  approval: { color: 'bg-green-500', icon: CheckCircle2 },
  revision: { color: 'bg-amber-500', icon: Edit3 },
  mention: { color: 'bg-purple-500', icon: Flag }
};

export function ReviewPage() {
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>(mockReviewItems);
  const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [filterCriterion, setFilterCriterion] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredItems = reviewItems.filter(item => {
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'pending' && item.status === 'pending') ||
      (activeTab === 'in-review' && item.status === 'in_review') ||
      (activeTab === 'approved' && item.status === 'approved') ||
      (activeTab === 'needs-revision' && item.status === 'needs_revision');
    
    const matchesCriterion = filterCriterion === 'all' || item.criterion === parseInt(filterCriterion);
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    
    return matchesTab && matchesCriterion && matchesStatus;
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedItem) return;

    const comment: Comment = {
      id: `c-${Date.now()}`,
      author: { id: 'current', name: 'You', role: 'User' },
      content: newComment,
      type: 'comment',
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      mentions: [],
      resolved: false,
      replies: []
    };

    setReviewItems(prev => prev.map(item => 
      item.id === selectedItem.id 
        ? { ...item, comments: [...item.comments, comment] }
        : item
    ));
    
    setSelectedItem(prev => prev ? {
      ...prev,
      comments: [...prev.comments, comment]
    } : null);
    
    setNewComment('');
  };

  const handleAddReply = (parentId: string) => {
    if (!replyContent.trim() || !selectedItem) return;

    const reply: Comment = {
      id: `c-${Date.now()}`,
      parentId,
      author: { id: 'current', name: 'You', role: 'User' },
      content: replyContent,
      type: 'comment',
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      mentions: [],
      resolved: false,
      replies: []
    };

    const updatedComments = selectedItem.comments.map(c => 
      c.id === parentId ? { ...c, replies: [...c.replies, reply] } : c
    );

    setReviewItems(prev => prev.map(item => 
      item.id === selectedItem.id 
        ? { ...item, comments: updatedComments }
        : item
    ));
    
    setSelectedItem(prev => prev ? { ...prev, comments: updatedComments } : null);
    setReplyContent('');
    setReplyingTo(null);
  };

  const handleLike = (commentId: string) => {
    if (!selectedItem) return;

    const updatedComments = selectedItem.comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          likes: c.isLiked ? c.likes - 1 : c.likes + 1,
          isLiked: !c.isLiked
        };
      }
      return c;
    });

    setReviewItems(prev => prev.map(item => 
      item.id === selectedItem.id 
        ? { ...item, comments: updatedComments }
        : item
    ));
    
    setSelectedItem(prev => prev ? { ...prev, comments: updatedComments } : null);
  };

  const handleResolve = (commentId: string) => {
    if (!selectedItem) return;

    const updatedComments = selectedItem.comments.map(c => 
      c.id === commentId ? { ...c, resolved: !c.resolved } : c
    );

    setReviewItems(prev => prev.map(item => 
      item.id === selectedItem.id 
        ? { ...item, comments: updatedComments }
        : item
    ));
    
    setSelectedItem(prev => prev ? { ...prev, comments: updatedComments } : null);
  };

  const handleStatusChange = (newStatus: ReviewStatus) => {
    if (!selectedItem) return;

    setReviewItems(prev => prev.map(item => 
      item.id === selectedItem.id ? { ...item, status: newStatus } : item
    ));
    
    setSelectedItem(prev => prev ? { ...prev, status: newStatus } : null);
  };

  const renderComment = (comment: Comment, isReply = false) => {
    const TypeIcon = commentTypeConfig[comment.type].icon;
    
    return (
      <div key={comment.id} className={`${isReply ? 'ml-12 mt-3' : 'mb-4'}`}>
        <div className={`flex gap-3 ${comment.resolved ? 'opacity-50' : ''}`}>
          <Avatar className="h-8 w-8 flex-shrink-0">
            <AvatarImage src={comment.author.avatar} />
            <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">{comment.author.name}</span>
              <Badge variant="outline" className="text-xs">{comment.author.role}</Badge>
              <span className="text-xs text-muted-foreground">{formatTimestamp(comment.timestamp)}</span>
              {comment.resolved && (
                <Badge className="bg-green-500 text-white text-xs">
                  <CheckCheck className="h-3 w-3 mr-1" />
                  Resolved
                </Badge>
              )}
            </div>
            
            {comment.highlightedText && (
              <div className="mt-2 p-2 bg-yellow-50 border-l-2 border-yellow-400 text-sm italic text-muted-foreground">
                "{comment.highlightedText}"
              </div>
            )}
            
            <p className="text-sm mt-1">{comment.content}</p>
            
            <div className="flex items-center gap-4 mt-2">
              <button 
                className={`flex items-center gap-1 text-xs ${comment.isLiked ? 'text-blue-500' : 'text-muted-foreground'} hover:text-blue-500`}
                onClick={() => handleLike(comment.id)}
              >
                <ThumbsUp className="h-3 w-3" />
                {comment.likes > 0 && comment.likes}
              </button>
              
              {!isReply && (
                <button 
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                  onClick={() => setReplyingTo(comment.id)}
                >
                  <Reply className="h-3 w-3" />
                  Reply
                </button>
              )}
              
              <button 
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                onClick={() => handleResolve(comment.id)}
              >
                <CheckCircle2 className="h-3 w-3" />
                {comment.resolved ? 'Unresolve' : 'Resolve'}
              </button>
            </div>
            
            {replyingTo === comment.id && (
              <div className="mt-3 flex gap-2">
                <Input 
                  placeholder="Write a reply..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleAddReply(comment.id);
                    }
                  }}
                />
                <Button size="sm" onClick={() => handleAddReply(comment.id)}>
                  <Send className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setReplyingTo(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
        
        {/* Render replies */}
        {comment.replies.length > 0 && (
          <div className="mt-2">
            {comment.replies.map(reply => renderComment(reply, true))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Review & Collaboration</h1>
          <p className="text-muted-foreground">
            Review and collaborate on narratives, metrics, and documents
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Review List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between mb-4">
              <CardTitle>Pending Reviews</CardTitle>
              <Badge>{filteredItems.length}</Badge>
            </div>
            
            {/* Filters */}
            <div className="space-y-2">
              <Select value={filterCriterion} onValueChange={setFilterCriterion}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="All Criteria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Criteria</SelectItem>
                  {[1, 2, 3, 4, 5, 6, 7].map(c => (
                    <SelectItem key={c} value={c.toString()}>Criterion {c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full grid grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="pending">New</TabsTrigger>
                <TabsTrigger value="in-review">Active</TabsTrigger>
                <TabsTrigger value="needs-revision">Revise</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <ScrollArea className="h-[500px]">
              <div className="divide-y">
                {filteredItems.map(item => {
                  const StatusIcon = statusConfig[item.status].icon;
                  return (
                    <button
                      key={item.id}
                      className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                        selectedItem?.id === item.id ? 'bg-muted' : ''
                      }`}
                      onClick={() => setSelectedItem(item)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Criterion {item.criterion} • v{item.version}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className={`p-1 rounded ${statusConfig[item.status].color}`}>
                              <StatusIcon className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-xs">{statusConfig[item.status].label}</span>
                          </div>
                        </div>
                        {item.comments.length > 0 && (
                          <Badge variant="outline" className="text-xs flex-shrink-0">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {item.comments.length}
                          </Badge>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Panel - Review Details */}
        <Card className="lg:col-span-2">
          {selectedItem ? (
            <>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{selectedItem.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <span>Submitted by {selectedItem.submittedBy.name}</span>
                      <span>•</span>
                      <span>{formatTimestamp(selectedItem.submittedAt)}</span>
                      <span>•</span>
                      <span>Version {selectedItem.version}</span>
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select 
                      value={selectedItem.status} 
                      onValueChange={(v) => handleStatusChange(v as ReviewStatus)}
                    >
                      <SelectTrigger className="w-[160px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="in_review">In Review</SelectItem>
                        <SelectItem value="approved">Approve</SelectItem>
                        <SelectItem value="rejected">Reject</SelectItem>
                        <SelectItem value="needs_revision">Needs Revision</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Reviewers:</span>
                    <div className="flex -space-x-2">
                      {selectedItem.reviewers.map((reviewer, idx) => (
                        <Avatar key={idx} className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">{reviewer.charAt(0)}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <Separator />
              
              <CardContent className="p-6">
                {/* Comments Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Comments & Feedback
                    </h3>
                    <Badge variant="outline">{selectedItem.comments.length}</Badge>
                  </div>
                  
                  <ScrollArea className="h-[350px] pr-4">
                    <div className="space-y-4">
                      {selectedItem.comments.map(comment => renderComment(comment))}
                    </div>
                  </ScrollArea>
                  
                  {/* Add Comment */}
                  <div className="flex gap-2 pt-4 border-t">
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarFallback>Y</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Add a comment... Use @ to mention someone"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="min-h-[80px]"
                      />
                      <div className="flex justify-end mt-2">
                        <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                          <Send className="h-4 w-4 mr-2" />
                          Post Comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[600px] text-muted-foreground">
              <FileText className="h-16 w-16 mb-4 opacity-30" />
              <p className="text-lg font-medium">Select a review item</p>
              <p className="text-sm">Choose an item from the list to view details and collaborate</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
