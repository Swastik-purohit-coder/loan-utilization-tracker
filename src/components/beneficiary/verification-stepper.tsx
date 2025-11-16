import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  CheckCircle, 
  Clock, 
  Circle,
  ArrowRight
} from 'lucide-react';

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
}

interface VerificationStepperProps {
  loanDetails: {
    loanId: string;
    amount: number;
    purpose: string;
    disbursedDate: string;
  };
}

export function VerificationStepper({ loanDetails }: VerificationStepperProps) {
  const steps: VerificationStep[] = [
    {
      id: 'disbursed',
      title: 'Funds Disbursed',
      description: 'Loan amount transferred to your account',
      status: 'completed',
      date: loanDetails.disbursedDate
    },
    {
      id: 'proof-submitted',
      title: 'Proof Submitted',
      description: 'Asset purchase documentation uploaded',
      status: 'completed',
      date: 'Jan 20, 2024'
    },
    {
      id: 'under-review',
      title: 'Under Review',
      description: 'Officer reviewing your submissions',
      status: 'current'
    },
    {
      id: 'approved',
      title: 'Verification Complete',
      description: 'Asset utilization verified successfully',
      status: 'pending'
    }
  ];

  const getStepIcon = (status: string, index: number) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-6 w-6 text-green-600" />;
      case 'current':
        return <Clock className="h-6 w-6 text-blue-600" />;
      default:
        return <Circle className="h-6 w-6 text-gray-400" />;
    }
  };

  const getStepColors = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-900',
          description: 'text-green-700'
        };
      case 'current':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-900',
          description: 'text-blue-700'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-700',
          description: 'text-gray-600'
        };
    }
  };

  const currentStepIndex = steps.findIndex(step => step.status === 'current');
  const completedSteps = steps.filter(step => step.status === 'completed').length;
  const progressPercentage = (completedSteps / steps.length) * 100;

  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Loan Verification Progress</h3>
              <p className="text-sm text-muted-foreground">Track your loan utilization verification</p>
            </div>
            <Badge variant="outline" className="text-blue-600 border-blue-200">
              {completedSteps}/{steps.length} Complete
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const colors = getStepColors(step.status);
              const isLast = index === steps.length - 1;

              return (
                <div key={step.id} className="relative">
                  <div className={`p-4 rounded-lg border ${colors.bg} ${colors.border}`}>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {getStepIcon(step.status, index)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-medium ${colors.text}`}>
                            {step.title}
                          </h4>
                          {step.date && (
                            <span className={`text-sm ${colors.description}`}>
                              {step.date}
                            </span>
                          )}
                        </div>
                        <p className={`text-sm mt-1 ${colors.description}`}>
                          {step.description}
                        </p>
                        
                        {/* Current step additional info */}
                        {step.status === 'current' && (
                          <div className="mt-3 p-3 bg-blue-100 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium text-blue-900">
                                Estimated completion: 2-3 business days
                              </span>
                            </div>
                            <p className="text-xs text-blue-700 mt-1">
                              Our review officer is verifying your submitted documentation
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Connector line */}
                  {!isLast && (
                    <div className="flex justify-start ml-7 my-2">
                      <div className={`w-0.5 h-4 ${
                        index < currentStepIndex ? 'bg-green-400' : 
                        index === currentStepIndex ? 'bg-blue-400' : 'bg-gray-300'
                      }`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next Action */}
          {currentStepIndex >= 0 && currentStepIndex < steps.length - 1 && (
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2">
                <ArrowRight className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-900">
                  Next: {steps[currentStepIndex + 1]?.title}
                </span>
              </div>
              <p className="text-xs text-yellow-700 mt-1">
                You'll be notified when the current review is complete
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}