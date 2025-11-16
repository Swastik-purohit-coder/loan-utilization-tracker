import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { CheckCircle, XCircle, Clock, Eye, MapPin, Calendar, Camera } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

interface Submission {
  id: string;
  beneficiaryName: string;
  loanId: string;
  loanAmount: number;
  purpose: string;
  submitDate: string;
  status: 'pending' | 'approved' | 'rejected';
  aiValidation: 'verified' | 'rejected' | 'pending';
  files: { name: string; type: 'image' | 'video'; url: string }[];
  location: { lat: number; lng: number; address: string };
  description: string;
  reviewNotes?: string;
}

export function ReviewSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 'SUB001',
      beneficiaryName: 'Rajesh Kumar',
      loanId: 'LN001',
      loanAmount: 50000,
      purpose: 'Agriculture Equipment',
      submitDate: '2024-10-01',
      status: 'pending',
      aiValidation: 'verified',
      files: [
        { name: 'tractor_front.jpg', type: 'image', url: '/api/placeholder/400/300' },
        { name: 'tractor_side.jpg', type: 'image', url: '/api/placeholder/400/300' },
        { name: 'operation_video.mp4', type: 'video', url: '/api/placeholder/400/300' }
      ],
      location: { lat: 28.6139, lng: 77.2090, address: 'Village Rampur, District Meerut, UP' },
      description: 'Purchased new tractor for farming operations. The equipment is in good condition and being used for agricultural purposes as intended.'
    },
    {
      id: 'SUB002',
      beneficiaryName: 'Priya Sharma',
      loanId: 'LN002',
      loanAmount: 75000,
      purpose: 'Dairy Equipment',
      submitDate: '2024-10-02',
      status: 'pending',
      aiValidation: 'rejected',
      files: [
        { name: 'milking_machine.jpg', type: 'image', url: '/api/placeholder/400/300' }
      ],
      location: { lat: 28.7041, lng: 77.1025, address: 'Village Kaithal, District Rohtak, HR' },
      description: 'Dairy milking equipment setup complete. Currently using for daily milk production.'
    }
  ]);

  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | null>(null);

  const handleReview = (submissionId: string, action: 'approve' | 'reject') => {
    setSubmissions(prev => prev.map(sub => 
      sub.id === submissionId 
        ? { ...sub, status: action === 'approve' ? 'approved' : 'rejected', reviewNotes }
        : sub
    ));
    setSelectedSubmission(null);
    setReviewNotes('');
    setReviewAction(null);
    toast.success(`Submission ${action}d successfully`);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending': return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'approved': return <Badge className="bg-green-600"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>;
      case 'rejected': return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
    }
  };

  const getAIValidationBadge = (validation: string) => {
    switch(validation) {
      case 'verified': return <Badge className="bg-blue-600">AI Verified</Badge>;
      case 'rejected': return <Badge variant="destructive">AI Rejected</Badge>;
      case 'pending': return <Badge variant="secondary">AI Processing</Badge>;
    }
  };

  const pendingSubmissions = submissions.filter(s => s.status === 'pending');
  const reviewedSubmissions = submissions.filter(s => s.status !== 'pending');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Submission Review Dashboard</CardTitle>
          <CardDescription>
            Review and approve beneficiary asset verification submissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pending">
                Pending Review ({pendingSubmissions.length})
              </TabsTrigger>
              <TabsTrigger value="reviewed">
                Reviewed ({reviewedSubmissions.length})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="pending" className="space-y-4">
              {pendingSubmissions.map((submission) => (
                <Card key={submission.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-medium">{submission.beneficiaryName}</h3>
                        <p className="text-sm text-muted-foreground">
                          Loan ID: {submission.loanId} • ₹{submission.loanAmount.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">{submission.purpose}</p>
                      </div>
                      <div className="flex gap-2">
                        {getStatusBadge(submission.status)}
                        {getAIValidationBadge(submission.aiValidation)}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4" />
                        {submission.submitDate}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Camera className="h-4 w-4" />
                        {submission.files.length} files
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4" />
                        Location verified
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            onClick={() => setSelectedSubmission(submission)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Review Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                          <DialogHeader>
                            <DialogTitle>Review Submission - {submission.beneficiaryName}</DialogTitle>
                            <DialogDescription>
                              Loan ID: {submission.loanId} • {submission.purpose}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Loan Amount</Label>
                                <p>₹{submission.loanAmount.toLocaleString()}</p>
                              </div>
                              <div>
                                <Label>AI Validation</Label>
                                <div>{getAIValidationBadge(submission.aiValidation)}</div>
                              </div>
                            </div>

                            <div>
                              <Label>Location</Label>
                              <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded">
                                <MapPin className="h-4 w-4" />
                                {submission.location.address}
                              </div>
                            </div>

                            <div>
                              <Label>Description</Label>
                              <p className="text-sm bg-gray-50 p-3 rounded">{submission.description}</p>
                            </div>

                            <div>
                              <Label>Uploaded Files ({submission.files.length})</Label>
                              <div className="grid grid-cols-3 gap-2">
                                {submission.files.map((file, index) => (
                                  <div key={index} className="border rounded p-2">
                                    <div className="bg-gray-100 h-24 rounded mb-2 flex items-center justify-center">
                                      {file.type === 'image' ? (
                                        <Camera className="h-8 w-8 text-gray-400" />
                                      ) : (
                                        <div className="text-gray-400">VIDEO</div>
                                      )}
                                    </div>
                                    <p className="text-xs truncate">{file.name}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="notes">Review Notes</Label>
                              <Textarea
                                id="notes"
                                value={reviewNotes}
                                onChange={(e) => setReviewNotes(e.target.value)}
                                placeholder="Add your review comments..."
                                rows={3}
                              />
                            </div>

                            <div className="flex gap-2">
                              <Button
                                className="flex-1 bg-green-600 hover:bg-green-700"
                                onClick={() => handleReview(submission.id, 'approve')}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                              <Button
                                variant="destructive"
                                className="flex-1"
                                onClick={() => handleReview(submission.id, 'reject')}
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="reviewed" className="space-y-4">
              {reviewedSubmissions.map((submission) => (
                <Card key={submission.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-medium">{submission.beneficiaryName}</h3>
                        <p className="text-sm text-muted-foreground">
                          Loan ID: {submission.loanId} • ₹{submission.loanAmount.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">{submission.purpose}</p>
                        {submission.reviewNotes && (
                          <p className="text-sm mt-2 bg-gray-50 p-2 rounded">
                            <strong>Review Notes:</strong> {submission.reviewNotes}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {getStatusBadge(submission.status)}
                        {getAIValidationBadge(submission.aiValidation)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}