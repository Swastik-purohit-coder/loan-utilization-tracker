import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { VerificationStepper } from '../beneficiary/verification-stepper';
import { AIChatbot } from '../support/ai-chatbot';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  FileCheck, 
  AlertTriangle, 
  Camera, 
  CheckCircle,
  Clock,
  XCircle,
  Upload,
  History,
  MapPin,
  CreditCard,
  ChevronRight,
  Globe,
  HelpCircle,
  Mic,
  BookOpen,
  Trophy,
  Lightbulb,
  Speaker,
  LogOut,
  Phone,
  IdCard,
  ArrowRight,
  Star,
  Heart
} from 'lucide-react';

interface DashboardProps {
  userType: 'beneficiary' | 'agency' | 'officer';
  userData: any;
}

export function Dashboard({ userType, userData }: DashboardProps) {
  const beneficiaryStats = {
    totalLoans: 1,
    activeSubmissions: 2,
    approvedSubmissions: 3,
    pendingReview: 1
  };

  const agencyStats = {
    totalBeneficiaries: 156,
    activeLoans: 134,
    completedVerifications: 89,
    pendingDocuments: 12
  };

  const officerStats = {
    pendingReviews: 8,
    approvedToday: 12,
    rejectedToday: 2,
    aiAlerts: 3
  };

  if (userType === 'beneficiary') {
    const loanDetails = {
      loanId: 'LN001',
      amount: 50000,
      purpose: 'Agriculture Equipment',
      disbursedDate: 'Jan 15, 2024'
    };

    const currentStep = 2; // Current loan journey step (0-3)
    const steps = [
      { emoji: '📥', label: 'Applied', status: 'completed' },
      { emoji: '📸', label: 'Upload', status: 'completed' },
      { emoji: '🔍', label: 'Review', status: 'current' },
      { emoji: '✅', label: 'Approved', status: 'pending' }
    ];

    return (
      <>
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            {/* Profile & Greeting */}
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                <AvatarImage src="https://images.unsplash.com/photo-1589292144899-2f43a71a1b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBydXJhbCUyMGZhcm1lciUyMG1vYmlsZSUyMHBob25lfGVufDF8fHx8MTc1OTY4NTgwNnww&ixlib=rb-4.1.0&q=80&w=150" />
                <AvatarFallback>{userData.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl">👋 Hello, {userData.name}!</h1>
                <div className="flex items-center gap-2 text-gray-600 mt-1">
                  <Phone className="h-4 w-4" />
                  <span>{userData.mobileNumber}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <IdCard className="h-4 w-4" />
                  <span>ID: {loanDetails.loanId}</span>
                </div>
              </div>
            </div>

            {/* Language & Help */}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="h-10 w-10 p-0">
                <Globe className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="outline" className="h-10 w-10 p-0">
                <HelpCircle className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Visual Loan Journey Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg">🚀 Your Loan Journey</h2>
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
                🟡 Under Review
              </Badge>
            </div>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-6 left-6 right-6 h-1 bg-gray-200 rounded-full">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>

              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center z-10">
                  <motion.div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border-4 ${
                      step.status === 'completed' ? 'bg-green-500 border-green-500 text-white' :
                      step.status === 'current' ? 'bg-blue-500 border-blue-500 text-white animate-pulse' :
                      'bg-gray-200 border-gray-300 text-gray-500'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    {step.emoji}
                  </motion.div>
                  <span className="text-xs mt-2 font-medium">{step.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Main Navigation - Card-Based Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Loan Status */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="h-32 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <h3 className="font-semibold text-blue-900">Loan Status</h3>
                  <p className="text-xs text-blue-700">Check Progress</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Upload Evidence */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="h-32 bg-gradient-to-br from-green-50 to-green-100 border-green-200 cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2">📷</div>
                  <h3 className="font-semibold text-green-900">Upload Photo</h3>
                  <p className="text-xs text-green-700">Add Evidence</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Impact Stories */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="h-32 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <h3 className="font-semibold text-purple-900">Success Stories</h3>
                  <p className="text-xs text-purple-700">Learn & Share</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Help & FAQs */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="h-32 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 cursor-pointer hover:shadow-lg transition-all">
                <CardContent className="p-4 h-full flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2">🎤</div>
                  <h3 className="font-semibold text-orange-900">Voice Help</h3>
                  <p className="text-xs text-orange-700">Ask Questions</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Smart Suggestions Section */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              💡 Smart Tips
            </h3>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">⏰</div>
                <div className="flex-1">
                  <p className="font-medium text-yellow-900">Reminder</p>
                  <p className="text-sm text-yellow-700">Upload installation photo before Oct 10th to avoid delays</p>
                </div>
                <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-white">
                  Upload Now
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-blue-50 border border-blue-200 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">📢</div>
                <div className="flex-1">
                  <p className="font-medium text-blue-900">Update</p>
                  <p className="text-sm text-blue-700">AI verification is now 50% faster! Submit photos anytime.</p>
                </div>
                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
                  Learn More
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Success Showcase */}
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1619884450027-8b9de02d481a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHN1Y2Nlc3MlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NTk2ODU4MTF8MA&ixlib=rb-4.1.0&q=80&w=80" 
                  alt="Success story" 
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <h4 className="font-semibold text-green-900">Featured Success</h4>
                  </div>
                  <p className="text-sm text-green-700">"My farm equipment loan helped me double my crop yield. Thank you NIDHI SETU!"</p>
                  <p className="text-xs text-green-600 mt-1">- Priya, Maharashtra</p>
                </div>
                <Heart className="h-6 w-6 text-red-500" />
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats - Visual */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-1">✅</div>
                <p className="text-xl font-bold text-green-700">{beneficiaryStats.approvedSubmissions}</p>
                <p className="text-xs text-green-600">Approved</p>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-1">⏳</div>
                <p className="text-xl font-bold text-yellow-700">{beneficiaryStats.pendingReview}</p>
                <p className="text-xs text-yellow-600">Pending</p>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-1">📱</div>
                <p className="text-xl font-bold text-blue-700">{beneficiaryStats.activeSubmissions}</p>
                <p className="text-xs text-blue-600">Total</p>
              </CardContent>
            </Card>
          </div>

          {/* Logout Button - Bottom */}
          <div className="pt-4">
            <Button 
              variant="outline" 
              className="w-full h-12 border-red-200 text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-5 w-5 mr-2" />
              🔚 Logout
            </Button>
          </div>
        </div>
        
        {/* AI Chatbot */}
        <AIChatbot userType={userType} currentUser={userData} />
      </>
    );
  }

  if (userType === 'agency') {
    return (
      <>
        <div className="space-y-6">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-6 text-white">
            <h1 className="text-xl mb-2">Agency Dashboard</h1>
            <p className="text-green-100">Manage beneficiary data and track verification progress</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-900">{agencyStats.totalBeneficiaries}</p>
                    <p className="text-sm text-blue-600">Total Beneficiaries</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-600 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-900">{agencyStats.activeLoans}</p>
                    <p className="text-sm text-green-600">Active Loans</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Verification Overview</CardTitle>
              <CardDescription>Asset verification progress across all beneficiaries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Completed Verifications</span>
                  <span>{agencyStats.completedVerifications}/{agencyStats.totalBeneficiaries}</span>
                </div>
                <Progress 
                  value={(agencyStats.completedVerifications / agencyStats.totalBeneficiaries) * 100} 
                  className="w-full" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">{agencyStats.completedVerifications}</p>
                  <p className="text-sm text-green-700">Completed</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-2xl font-bold text-yellow-600">{agencyStats.pendingDocuments}</p>
                  <p className="text-sm text-yellow-700">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button className="h-12 bg-green-600 hover:bg-green-700">
              <Users className="h-5 w-5 mr-2" />
              Add New Beneficiary
            </Button>
            <Button variant="outline" className="h-12">
              <FileCheck className="h-5 w-5 mr-2" />
              Generate Reports
            </Button>
          </div>
        </div>
        
        {/* AI Chatbot */}
        <AIChatbot userType={userType} currentUser={userData} />
      </>
    );
  }

  if (userType === 'officer') {
    return (
      <>
        <div className="space-y-6">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-6 text-white">
            <h1 className="text-xl mb-2">Review Officer Dashboard</h1>
            <p className="text-purple-100">Efficiently review and approve loan verification submissions</p>
          </div>

          {/* At-a-Glance Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-600 rounded-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-yellow-900">{officerStats.pendingReviews}</p>
                    <p className="text-sm text-yellow-600">Pending Reviews</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-600 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-900">{officerStats.approvedToday}</p>
                    <p className="text-sm text-green-600">Approved Today</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Verification Queue Priority */}
          <Card>
            <CardHeader>
              <CardTitle>Priority Queue</CardTitle>
              <CardDescription>Submissions requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-red-900">High Priority</p>
                    <p className="text-sm text-red-700">3 submissions flagged by AI</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="border-red-200 text-red-700">
                  Review Now
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-yellow-900">Standard Queue</p>
                    <p className="text-sm text-yellow-700">5 submissions awaiting review</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="border-yellow-200 text-yellow-700">
                  Start Review
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today's Statistics</CardTitle>
              <CardDescription>Your review activity and performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-xl font-bold text-green-600">{officerStats.approvedToday}</p>
                  <p className="text-sm text-green-700">Approved</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-xl font-bold text-red-600">{officerStats.rejectedToday}</p>
                  <p className="text-sm text-red-700">Rejected</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-xl font-bold text-yellow-600">{officerStats.aiAlerts}</p>
                  <p className="text-sm text-yellow-700">AI Alerts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>Automated analysis and recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-900">Location Inconsistencies</p>
                  <p className="text-xs text-yellow-700">3 submissions with GPS location mismatches detected</p>
                </div>
                <Badge variant="outline" className="text-yellow-600 border-yellow-300">
                  Action Required
                </Badge>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-900">AI Performance</p>
                  <p className="text-xs text-green-700">89% accuracy rate this week - Above target threshold</p>
                </div>
                <Badge variant="outline" className="text-green-600 border-green-300">
                  On Track
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* AI Chatbot */}
        <AIChatbot userType={userType} currentUser={userData} />
      </>
    );
  }

  return null;
}