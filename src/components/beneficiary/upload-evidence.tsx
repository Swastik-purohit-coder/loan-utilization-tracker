import { useState, useRef } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { motion } from 'motion/react';
import { 
  Camera, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Upload, 
  Info,
  Lightbulb,
  WifiOff,
  Smartphone,
  FileCheck,
  ArrowLeft,
  Globe,
  HelpCircle,
  Video,
  BookOpen,
  Edit,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { AntiFraudChecks } from '../fraud-prevention/anti-fraud-checks';

interface UploadEvidenceProps {
  loanDetails: {
    loanId: string;
    amount: number;
    purpose: string;
    disbursedDate: string;
  };
}

export function UploadEvidence({ loanDetails }: UploadEvidenceProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<GeolocationPosition | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [aiValidation, setAiValidation] = useState<{status: 'pending' | 'verified' | 'rejected', message: string} | null>(null);
  const [showFraudChecks, setShowFraudChecks] = useState(false);
  const [currentStep, setCurrentStep] = useState<'capture' | 'preview' | 'complete'>('capture');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [pendingQueue, setPendingQueue] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(position);
          toast.success('Location captured successfully');
        },
        (error) => {
          toast.error('Could not get location. Please enable location services.');
        }
      );
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one file');
      return;
    }
    
    if (!location) {
      toast.error('Please capture your location first');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI validation
    setTimeout(() => {
      const isValid = Math.random() > 0.3; // 70% success rate
      setAiValidation({
        status: isValid ? 'verified' : 'rejected',
        message: isValid 
          ? 'Asset verification successful. Images match loan purpose and show legitimate asset.'
          : 'Asset verification failed. Images do not clearly show the purchased asset or location mismatch detected.'
      });
      setIsUploading(false);
      toast.success('Upload completed');
    }, 2500);
  };

  // Capture Step - Visual-First Guided Upload Flow
  const renderCaptureStep = () => (
    <div className="space-y-5">
      {/* Header with Language Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">📤 Upload Asset Proof</h1>
          <p className="text-gray-600">Submit photo/video proof of your equipment</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="h-10 w-10 p-0">
            <Globe className="h-5 w-5" />
          </Button>
          <Button size="sm" variant="outline" className="h-10 w-10 p-0">
            <HelpCircle className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Offline Status */}
      {isOffline && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-orange-100 border-2 border-orange-300 rounded-2xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl">📡</div>
            <div>
              <p className="font-semibold text-orange-900">Offline Mode</p>
              <p className="text-sm text-orange-800">Photos will be saved and uploaded when online</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Loan Summary Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200"
      >
        <div className="flex items-center gap-4">
          <div className="text-4xl">🌾</div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-blue-900">
              {loanDetails.purpose}
            </h2>
            <p className="text-lg text-blue-700">₹{loanDetails.amount.toLocaleString()}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="text-sm">📡</div>
              <span className="text-sm text-blue-600">Online submission active</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 1️⃣ Guided Instructions Card */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">1️⃣</div>
            <span>Photo Tips</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-xl border-2 border-yellow-200">
              <div className="text-3xl mb-2">☀️</div>
              <p className="font-semibold">Good Lighting</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl border-2 border-green-200">
              <div className="text-3xl mb-2">📦</div>
              <p className="font-semibold">Full Asset</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
              <div className="text-3xl mb-2">🔖</div>
              <p className="font-semibold">Serial Number</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
              <div className="text-3xl mb-2">📐</div>
              <p className="font-semibold">Multiple Angles</p>
            </div>
          </div>
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              <BookOpen className="h-4 w-4 mr-2" />
              📘 View Full Guide
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 2️⃣ Capture Location Section */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">2️⃣</div>
            <span>Location</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={getCurrentLocation}
              className={`w-full h-16 rounded-xl text-lg ${
                location 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
              disabled={location !== null}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">
                  {location ? '✅' : '📍'}
                </div>
                <div className="text-left">
                  <p className="font-semibold">
                    {location ? 'Location Saved!' : 'Capture Location'}
                  </p>
                  <p className="text-sm opacity-90">
                    {location ? 'GPS coordinates captured' : 'Tap to get current location'}
                  </p>
                </div>
              </div>
            </Button>
          </motion.div>
        </CardContent>
      </Card>

      {/* 3️⃣ Upload Photos & Videos */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">3️⃣</div>
            <span>Take Photos</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`border-3 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              selectedFiles.length > 0 
                ? 'border-green-400 bg-green-50' 
                : 'border-blue-400 bg-blue-50'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            {selectedFiles.length > 0 ? (
              <div>
                <div className="text-5xl mb-3">✅</div>
                <p className="text-xl font-semibold text-green-700">
                  {selectedFiles.length} Photos Added!
                </p>
                <p className="text-green-600 mt-2">Tap to add more</p>
              </div>
            ) : (
              <div>
                <div className="flex justify-center gap-4 mb-4">
                  <div className="text-4xl">📷</div>
                  <div className="text-4xl">🎥</div>
                </div>
                <p className="text-xl font-semibold text-blue-700">Take Photo / Video</p>
                <p className="text-blue-600 mt-2">Tap to open camera</p>
              </div>
            )}
          </motion.div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*"
            capture="environment"
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* File Previews */}
          {selectedFiles.length > 0 && (
            <div className="mt-4 space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <div className="text-xl">📱</div>
                <span>Your Photos ({selectedFiles.length})</span>
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {selectedFiles.map((file, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative bg-gray-50 rounded-xl p-4 border-2"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="text-lg">
                        {file.type.startsWith('video/') ? '🎥' : '📷'}
                      </div>
                      <span className="text-sm font-medium truncate">{file.name}</span>
                    </div>
                    <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2 h-8 w-8 rounded-full p-0"
                      onClick={() => removeFile(index)}
                    >
                      ❌
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 4️⃣ Additional Details (Optional) */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">4️⃣</div>
            <span>Extra Details</span>
            <Badge variant="outline" className="text-xs">Optional</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            <div className="text-3xl">📝</div>
            <div className="flex-1">
              <Textarea
                placeholder="Add brand, serial number, or other details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="resize-none rounded-xl border-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 5️⃣ Review & Submit Section */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">5️⃣</div>
            <span>Ready to Submit?</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Summary */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <div className="text-lg">📍</div>
                <span>Location:</span>
              </span>
              <span className={location ? 'text-green-600' : 'text-red-600'}>
                {location ? '✅ Captured' : '🔴 Not Captured'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <div className="text-lg">📸</div>
                <span>Photos:</span>
              </span>
              <span className={selectedFiles.length > 0 ? 'text-green-600' : 'text-red-600'}>
                {selectedFiles.length > 0 ? `✅ ${selectedFiles.length} Added` : '🔴 No Photos'}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={() => setCurrentStep('preview')}
              className="w-full h-16 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 rounded-xl text-lg"
              disabled={selectedFiles.length === 0 || !location}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">✅</div>
                <div className="text-left">
                  <p className="font-semibold">Submit for Verification</p>
                  <p className="text-sm opacity-90">Review and send your proof</p>
                </div>
                <ArrowRight className="h-6 w-6" />
              </div>
            </Button>
          </motion.div>

          {/* Error Message */}
          {(selectedFiles.length === 0 || !location) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 bg-yellow-100 border-2 border-yellow-300 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">💡</div>
                <div>
                  <p className="font-semibold text-yellow-900">Complete These Steps:</p>
                  <div className="text-sm text-yellow-800 mt-1">
                    {!location && <p>🔴 Add your location</p>}
                    {selectedFiles.length === 0 && <p>🔴 Take at least 1 photo</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  // Preview Step - Visual Review Before Submission
  const renderPreviewStep = () => (
    <div className="space-y-5">
      {/* Header with Back Button */}
      <div className="flex items-center gap-3">
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            variant="outline"
            onClick={() => setCurrentStep('capture')}
            className="h-12 px-4 rounded-xl"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </Button>
        </motion.div>
        <div>
          <h1 className="text-2xl">👀 Review Submission</h1>
          <p className="text-gray-600">Check everything before sending</p>
        </div>
      </div>

      {/* Submission Summary Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200"
      >
        <h2 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <div className="text-2xl">📋</div>
          <span>Submission Summary</span>
        </h2>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-white rounded-xl p-3">
            <span className="flex items-center gap-2">
              <div className="text-xl">📱</div>
              <span>Files:</span>
            </span>
            <span className="font-semibold text-blue-900">
              {selectedFiles.length} photo(s)/video(s)
            </span>
          </div>
          
          <div className="flex items-center justify-between bg-white rounded-xl p-3">
            <span className="flex items-center gap-2">
              <div className="text-xl">📍</div>
              <span>Location:</span>
            </span>
            <span className="font-semibold text-green-600">✅ GPS Verified</span>
          </div>
          
          <div className="flex items-center justify-between bg-white rounded-xl p-3">
            <span className="flex items-center gap-2">
              <div className="text-xl">🕐</div>
              <span>Time:</span>
            </span>
            <span className="font-semibold text-blue-900 text-sm">
              {new Date().toLocaleString()}
            </span>
          </div>
          
          {description && (
            <div className="bg-white rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="text-xl">📝</div>
                <span>Notes:</span>
              </div>
              <p className="text-gray-700 ml-8">{description}</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Upload Progress */}
      {isUploading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="text-3xl animate-spin">⏳</div>
            <h3 className="text-xl font-semibold text-blue-900">Uploading...</h3>
          </div>
          
          <Progress value={uploadProgress} className="w-full h-3 mb-3" />
          
          <div className="flex items-center gap-2 text-blue-700">
            <div className="text-lg">🔄</div>
            <span>Processing and validating... {uploadProgress}%</span>
          </div>
        </motion.div>
      )}

      {/* AI Validation Result */}
      {aiValidation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-2xl p-6 border-2 ${
            aiValidation.status === 'verified' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="text-3xl">
              {aiValidation.status === 'verified' ? '✅' : '❌'}
            </div>
            <div>
              <h3 className="text-xl font-semibold">
                {aiValidation.status === 'verified' ? '🎉 Verification Successful!' : '🔍 Needs Review'}
              </h3>
              <Badge className={aiValidation.status === 'verified' 
                ? 'bg-green-600 text-white' 
                : 'bg-red-600 text-white'
              }>
                {aiValidation.status === 'verified' ? 'Verified' : 'Review Required'}
              </Badge>
            </div>
          </div>
          <p className="text-gray-700 ml-12">{aiValidation.message}</p>
        </motion.div>
      )}

      {/* Submit Button */}
      <Card className="rounded-2xl border-2">
        <CardContent className="p-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleUpload}
              className="w-full h-16 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 rounded-xl text-lg"
              disabled={isUploading}
            >
              {isUploading ? (
                <div className="flex items-center gap-3">
                  <div className="text-3xl animate-spin">⏳</div>
                  <div>
                    <p className="font-semibold">Processing...</p>
                    <p className="text-sm opacity-90">Please wait</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🚀</div>
                  <div className="text-left">
                    <p className="font-semibold">
                      {isOffline ? '💾 Save for Later' : '✅ Submit Asset Proof'}
                    </p>
                    <p className="text-sm opacity-90">
                      {isOffline ? 'Will upload when online' : 'Send for verification'}
                    </p>
                  </div>
                </div>
              )}
            </Button>
          </motion.div>
          
          {/* Offline Alert */}
          {isOffline && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 bg-orange-100 border-2 border-orange-300 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">📡</div>
                <div>
                  <p className="font-semibold text-orange-900">Offline Mode</p>
                  <p className="text-sm text-orange-800">
                    Your submission will be saved and uploaded automatically when connected
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {currentStep === 'capture' && renderCaptureStep()}
      {currentStep === 'preview' && renderPreviewStep()}

      {/* Fraud Prevention Checks - Only show in preview */}
      {currentStep === 'preview' && showFraudChecks && (
        <AntiFraudChecks 
          files={selectedFiles} 
          location={location}
          onChecksComplete={(results) => {
            console.log('Fraud check results:', results);
            toast.success('Security checks completed');
          }}
        />
      )}
    </div>
  );
}