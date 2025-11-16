import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { CheckCircle, AlertTriangle, XCircle, Shield, Camera, MapPin, Clock } from 'lucide-react';

interface FraudCheck {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'warning' | 'checking';
  message: string;
  severity: 'low' | 'medium' | 'high';
}

interface AntiFraudChecksProps {
  files: File[];
  location?: GeolocationPosition;
  onChecksComplete: (results: FraudCheck[]) => void;
}

export function AntiFraudChecks({ files, location, onChecksComplete }: AntiFraudChecksProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [checks, setChecks] = useState<FraudCheck[]>([]);

  const runFraudChecks = async () => {
    setIsRunning(true);
    setProgress(0);
    
    const fraudChecks: FraudCheck[] = [
      {
        id: 'duplicate_check',
        name: 'Duplicate Image Detection',
        status: 'checking',
        message: 'Checking for previously uploaded images...',
        severity: 'high'
      },
      {
        id: 'live_verification',
        name: 'Live Verification Check',
        status: 'checking',
        message: 'Verifying real-time capture...',
        severity: 'high'
      },
      {
        id: 'metadata_check',
        name: 'Image Tampering Detection',
        status: 'checking',
        message: 'Analyzing EXIF metadata...',
        severity: 'medium'
      },
      {
        id: 'location_validation',
        name: 'Location Consistency',
        status: 'checking',
        message: 'Validating geographic consistency...',
        severity: 'medium'
      },
      {
        id: 'timestamp_check',
        name: 'Timestamp Verification',
        status: 'checking',
        message: 'Checking capture timestamps...',
        severity: 'low'
      }
    ];

    setChecks(fraudChecks);

    // Simulate fraud detection checks
    for (let i = 0; i < fraudChecks.length; i++) {
      setTimeout(() => {
        setProgress(((i + 1) / fraudChecks.length) * 100);
        
        setChecks(prev => prev.map((check, index) => {
          if (index === i) {
            // Simulate different check results
            const results = simulateCheckResult(check.id);
            return { ...check, ...results };
          }
          return check;
        }));

        if (i === fraudChecks.length - 1) {
          setTimeout(() => {
            setIsRunning(false);
            onChecksComplete(fraudChecks);
          }, 500);
        }
      }, (i + 1) * 800);
    }
  };

  const simulateCheckResult = (checkId: string) => {
    const random = Math.random();
    
    switch (checkId) {
      case 'duplicate_check':
        if (random > 0.9) {
          return {
            status: 'failed' as const,
            message: 'Duplicate image detected in previous submissions'
          };
        }
        return {
          status: 'passed' as const,
          message: 'No duplicate images found'
        };

      case 'live_verification':
        if (random > 0.8) {
          return {
            status: 'warning' as const,
            message: 'Consider live selfie verification for higher confidence'
          };
        }
        return {
          status: 'passed' as const,
          message: 'Real-time capture verified'
        };

      case 'metadata_check':
        if (random > 0.85) {
          return {
            status: 'warning' as const,
            message: 'Image editing software detected in metadata'
          };
        }
        return {
          status: 'passed' as const,
          message: 'No tampering detected'
        };

      case 'location_validation':
        if (!location) {
          return {
            status: 'failed' as const,
            message: 'Location data not available'
          };
        }
        if (random > 0.9) {
          return {
            status: 'warning' as const,
            message: 'Location outside expected radius (>5km from registered address)'
          };
        }
        return {
          status: 'passed' as const,
          message: 'Location within expected range'
        };

      case 'timestamp_check':
        return {
          status: 'passed' as const,
          message: 'Timestamps are consistent and recent'
        };

      default:
        return {
          status: 'passed' as const,
          message: 'Check completed successfully'
        };
    }
  };

  const getCheckIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'failed': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'checking': return <div className="h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
    }
  };

  const getCheckBadge = (status: string) => {
    switch (status) {
      case 'passed': return <Badge className="bg-green-600">Passed</Badge>;
      case 'failed': return <Badge variant="destructive">Failed</Badge>;
      case 'warning': return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'checking': return <Badge variant="secondary">Checking...</Badge>;
    }
  };

  const failedChecks = checks.filter(c => c.status === 'failed').length;
  const warningChecks = checks.filter(c => c.status === 'warning').length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Fraud Prevention Checks
        </CardTitle>
        <CardDescription>
          AI-powered verification to prevent asset diversion and fraud
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isRunning && checks.length === 0 && (
          <div className="text-center p-6">
            <Shield className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-muted-foreground mb-4">
              Run comprehensive fraud detection checks on uploaded evidence
            </p>
            <button
              onClick={runFraudChecks}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Fraud Detection
            </button>
          </div>
        )}

        {isRunning && (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Running security checks...</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {checks.length > 0 && (
          <div className="space-y-3">
            {failedChecks > 0 && (
              <Alert>
                <XCircle className="h-4 w-4" />
                <AlertDescription>
                  {failedChecks} critical security check{failedChecks > 1 ? 's' : ''} failed. 
                  Manual review recommended.
                </AlertDescription>
              </Alert>
            )}

            {warningChecks > 0 && failedChecks === 0 && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  {warningChecks} warning{warningChecks > 1 ? 's' : ''} detected. 
                  Additional verification may be required.
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              {checks.map((check) => (
                <div key={check.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getCheckIcon(check.status)}
                    <div>
                      <p className="text-sm font-medium">{check.name}</p>
                      <p className="text-xs text-muted-foreground">{check.message}</p>
                    </div>
                  </div>
                  {getCheckBadge(check.status)}
                </div>
              ))}
            </div>

            {!isRunning && (
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">
                    {checks.filter(c => c.status === 'passed').length}
                  </p>
                  <p className="text-xs text-muted-foreground">Passed</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-yellow-600">{warningChecks}</p>
                  <p className="text-xs text-muted-foreground">Warnings</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-red-600">{failedChecks}</p>
                  <p className="text-xs text-muted-foreground">Failed</p>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}