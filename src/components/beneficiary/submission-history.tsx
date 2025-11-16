import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  AlertTriangle, 
  Calendar, 
  MapPin, 
  Camera,
  FileText,
  RefreshCw,
  ArrowRight,
  Eye
} from 'lucide-react';

interface Submission {
  id: string;
  date: string;
  type: string;
  status: 'under-review' | 'approved' | 'rejected' | 'resubmitted';
  image: string;
  description: string;
  rejectionReason?: string;
  reviewNotes?: string;
  location: string;
  aiConfidence?: number;
}

export function SubmissionHistory() {
  const [submissions] = useState<Submission[]>([
    {
      id: 'SUB001',
      date: '2024-01-20T10:30:00Z',
      type: 'Asset Purchase Receipt',
      status: 'approved',
      image: '/api/placeholder/300/200',
      description: 'Receipt for agriculture equipment purchase',
      location: 'Jaipur, Rajasthan',
      aiConfidence: 95,
      reviewNotes: 'Verified - Clear documentation with valid vendor details'
    },
    {
      id: 'SUB002',
      date: '2024-01-22T14:15:00Z',
      type: 'Asset Photo Documentation',
      status: 'approved',
      image: '/api/placeholder/300/200',
      description: 'Tractor and equipment at farm location',
      location: 'Jaipur, Rajasthan',
      aiConfidence: 92,
      reviewNotes: 'Verified - Asset matches loan purpose and specifications'
    },
    {
      id: 'SUB003',
      date: '2024-01-25T09:45:00Z',
      type: 'Installation Proof',
      status: 'under-review',
      image: '/api/placeholder/300/200',
      description: 'Equipment installed and operational at farm',
      location: 'Jaipur, Rajasthan',
      aiConfidence: 89
    },
    {
      id: 'SUB004',
      date: '2024-01-18T16:20:00Z',
      type: 'Asset Video Documentation',
      status: 'rejected',
      image: '/api/placeholder/300/200',
      description: 'Video showing equipment functionality',
      location: 'Jaipur, Rajasthan',
      aiConfidence: 67,
      rejectionReason: 'Video quality insufficient - asset details not clearly visible. Please retake with better lighting and closer view of serial numbers.'
    }
  ]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'approved':
        return {
          color: 'bg-green-100 text-green-700 border-green-200',
          icon: CheckCircle,
          iconColor: 'text-green-600',
          label: 'Approved'
        };
      case 'under-review':
        return {
          color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
          icon: Clock,
          iconColor: 'text-yellow-600',
          label: 'Under Review'
        };
      case 'rejected':
        return {
          color: 'bg-red-100 text-red-700 border-red-200',
          icon: XCircle,
          iconColor: 'text-red-600',
          label: 'Rejected'
        };
      case 'resubmitted':
        return {
          color: 'bg-blue-100 text-blue-700 border-blue-200',
          icon: RefreshCw,
          iconColor: 'text-blue-600',
          label: 'Resubmitted'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          icon: Clock,
          iconColor: 'text-gray-600',
          label: 'Unknown'
        };
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-xl">Submission History</h1>
        <p className="text-muted-foreground">
          Track all your asset proof submissions and their review status
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-6 w-6 mx-auto mb-2 text-green-600" />
            <p className="text-xl font-bold text-green-700">
              {submissions.filter(s => s.status === 'approved').length}
            </p>
            <p className="text-sm text-green-600">Approved</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
            <p className="text-xl font-bold text-yellow-700">
              {submissions.filter(s => s.status === 'under-review').length}
            </p>
            <p className="text-sm text-yellow-600">Under Review</p>
          </CardContent>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4 text-center">
            <XCircle className="h-6 w-6 mx-auto mb-2 text-red-600" />
            <p className="text-xl font-bold text-red-700">
              {submissions.filter(s => s.status === 'rejected').length}
            </p>
            <p className="text-sm text-red-600">Rejected</p>
          </CardContent>
        </Card>
      </div>

      {/* Submissions List */}
      <div className="space-y-4">
        {submissions.map((submission) => {
          const statusConfig = getStatusConfig(submission.status);
          const StatusIcon = statusConfig.icon;

          return (
            <Card key={submission.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-4">
                  {/* Header Row */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Camera className="h-5 w-5 text-gray-600" />
                        </div>
                        <div>
                          <h3 className="font-medium">{submission.type}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(submission.date)}</span>
                            <span>•</span>
                            <MapPin className="h-3 w-3" />
                            <span>{submission.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className={statusConfig.color}>
                        <StatusIcon className={`h-3 w-3 mr-1 ${statusConfig.iconColor}`} />
                        {statusConfig.label}
                      </Badge>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    {submission.description}
                  </p>

                  {/* AI Confidence */}
                  {submission.aiConfidence && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">AI Confidence:</span>
                      <Badge variant="outline" className={
                        submission.aiConfidence >= 90 ? 'text-green-600 border-green-200' :
                        submission.aiConfidence >= 80 ? 'text-yellow-600 border-yellow-200' :
                        'text-red-600 border-red-200'
                      }>
                        {submission.aiConfidence}%
                      </Badge>
                    </div>
                  )}

                  {/* Review Notes for Approved Items */}
                  {submission.status === 'approved' && submission.reviewNotes && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-green-900">Officer Review</p>
                          <p className="text-sm text-green-700 mt-1">{submission.reviewNotes}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Rejection Reason and Action */}
                  {submission.status === 'rejected' && submission.rejectionReason && (
                    <div className="space-y-3">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-red-900">Rejection Reason</p>
                            <p className="text-sm text-red-700 mt-1">{submission.rejectionReason}</p>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Resubmit with Corrections
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    
                    {submission.status === 'under-review' && (
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Track Progress
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State for New Users */}
      {submissions.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="font-medium mb-2">No Submissions Yet</h3>
            <p className="text-muted-foreground mb-4">
              Start by submitting proof of your asset purchase
            </p>
            <Button>
              <Camera className="h-4 w-4 mr-2" />
              Submit First Proof
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}