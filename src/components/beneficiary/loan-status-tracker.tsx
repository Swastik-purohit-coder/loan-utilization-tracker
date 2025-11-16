import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Bell, 
  BellOff, 
  Smartphone, 
  Wifi, 
  WifiOff,
  Calendar,
  FileText,
  Upload,
  Eye,
  UploadCloud,
  History,
  BookOpen,
  HelpCircle,
  Phone,
  Globe,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface LoanStatus {
  id: string;
  stage: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
  description: string;
  actionRequired?: boolean;
}

interface Notification {
  id: string;
  type: 'reminder' | 'update' | 'urgent';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export function LoanStatusTracker() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'reminder',
      title: 'Evidence Upload Reminder',
      message: 'Please upload photos of your newly purchased equipment within 7 days.',
      timestamp: '2024-10-03T10:00:00',
      read: false
    },
    {
      id: '2',
      type: 'update',
      title: 'Verification Approved',
      message: 'Your asset verification has been approved by the review officer.',
      timestamp: '2024-10-01T15:30:00',
      read: true
    }
  ]);

  const loanStatuses: LoanStatus[] = [
    {
      id: '1',
      stage: 'Loan Application',
      status: 'completed',
      date: '2024-01-10',
      description: 'Application submitted and approved'
    },
    {
      id: '2', 
      stage: 'Loan Disbursement',
      status: 'completed',
      date: '2024-01-15',
      description: 'Funds transferred to your account'
    },
    {
      id: '3',
      stage: 'Asset Purchase',
      status: 'completed',
      date: '2024-01-20',
      description: 'Equipment purchased as per loan purpose'
    },
    {
      id: '4',
      stage: 'Evidence Upload',
      status: 'current',
      description: 'Upload photos/videos of purchased assets',
      actionRequired: true
    },
    {
      id: '5',
      stage: 'Verification Review',
      status: 'pending',
      description: 'Officer review of submitted evidence'
    },
    {
      id: '6',
      stage: 'Compliance Complete',
      status: 'pending',
      description: 'Final compliance confirmation'
    }
  ];

  const currentStageIndex = loanStatuses.findIndex(status => status.status === 'current');
  const completedStages = loanStatuses.filter(status => status.status === 'completed').length;
  const totalStages = loanStatuses.length;
  const progressPercentage = (completedStages / totalStages) * 100;

  const handleNotificationToggle = () => {
    setNotificationsEnabled(!notificationsEnabled);
    toast.success(notificationsEnabled ? 'Notifications disabled' : 'Notifications enabled');
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const sendSMSFallback = () => {
    toast.success('SMS status update sent to your registered mobile number');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'current': return <Clock className="h-5 w-5 text-blue-600" />;
      case 'pending': return <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-600';
      case 'current': return 'bg-blue-600';
      case 'pending': return 'bg-gray-300';
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-5">
      {/* Header with Language Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge className="bg-blue-600 text-white px-3 py-1">LN001</Badge>
            <h1 className="text-2xl">📊 Loan Progress</h1>
          </div>
          <p className="text-gray-600">Track your loan step by step</p>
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

      {/* Overall Progress Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200"
      >
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl">🎯 Overall Progress</h2>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">{Math.round(progressPercentage)}%</p>
            <p className="text-sm text-blue-700">Complete</p>
          </div>
        </div>
        
        <div className="relative">
          <Progress value={progressPercentage} className="w-full h-3 mb-2" />
          <motion.div 
            className="absolute top-0 left-0 h-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <p className="text-blue-700">✅ {completedStages} of {totalStages} steps done</p>
          <p className="text-blue-600">🎯 Keep going!</p>
        </div>
      </motion.div>

      {/* Action Alert Banner */}
      {loanStatuses[currentStageIndex]?.actionRequired && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-300 rounded-2xl p-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-3xl animate-pulse">
                📷
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-yellow-900 mb-1">
                🚨 Action Needed
              </h3>
              <p className="text-yellow-800 mb-3">
                Upload photos/videos of your purchased assets
              </p>
              <Button 
                size="lg" 
                className="bg-yellow-600 hover:bg-yellow-700 text-white h-12 px-6"
              >
                📤 Upload Now
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Visual Step Tracker */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">🗓️</div>
            <span>Verification Timeline</span>
          </CardTitle>
          <CardDescription>Your loan journey step by step</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loanStatuses.map((status, index) => (
              <motion.div 
                key={status.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  status.status === 'completed' ? 'bg-green-50 border-green-200' :
                  status.status === 'current' ? 'bg-blue-50 border-blue-300 ring-2 ring-blue-100' :
                  'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Step Number & Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border-2 ${
                      status.status === 'completed' ? 'bg-green-500 border-green-500 text-white' :
                      status.status === 'current' ? 'bg-blue-500 border-blue-500 text-white animate-pulse' :
                      'bg-gray-200 border-gray-300 text-gray-500'
                    }`}>
                      {status.id === '1' ? '📥' :
                       status.id === '2' ? '💰' :
                       status.id === '3' ? '🛍️' :
                       status.id === '4' ? '📷' :
                       status.id === '5' ? '🔍' : '✅'}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">
                        {index + 1}️⃣ {status.stage}
                      </h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        status.status === 'completed' ? 'bg-green-200 text-green-800' :
                        status.status === 'current' ? 'bg-blue-200 text-blue-800' :
                        'bg-gray-200 text-gray-600'
                      }`}>
                        {status.status === 'completed' ? '✅ Done' :
                         status.status === 'current' ? '🟡 In Progress' :
                         '⚪ Pending'}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-2">{status.description}</p>
                    
                    {status.date && (
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        📅 {status.date}
                      </p>
                    )}

                    {/* Action Buttons */}
                    {status.status === 'current' && status.actionRequired && (
                      <div className="mt-3 flex gap-2">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          📷 Upload Now
                        </Button>
                        <Button variant="outline">
                          📖 Guidelines
                        </Button>
                      </div>
                    )}

                    {status.status === 'pending' && (
                      <p className="text-sm text-gray-500 mt-2">
                        {status.id === '5' ? '⏱ Awaiting review' : '⏱ Coming next'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Connecting Line */}
                {index < loanStatuses.length - 1 && (
                  <div className="absolute left-10 top-16 w-0.5 h-8 bg-gray-300"></div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications Section */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-2xl">🔔</div>
              <span>Updates</span>
              {unreadNotifications > 0 && (
                <Badge className="bg-red-500 text-white">
                  {unreadNotifications} New
                </Badge>
              )}
            </div>
            <Button size="sm" variant="outline">
              <Globe className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
              }`}
              onClick={() => markNotificationAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">
                  {notification.title.includes('Upload') ? '📸' : '✅'}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{notification.title}</h4>
                  <p className="text-gray-700 text-sm mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">
                    📅 {new Date(notification.timestamp).toLocaleDateString()}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">⚡</div>
            <span>Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {/* Upload Evidence */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="w-full h-20 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white flex-col rounded-xl">
                <div className="text-3xl mb-1">📤</div>
                <span>Upload</span>
              </Button>
            </motion.div>

            {/* View History */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="w-full h-20 flex-col rounded-xl border-2">
                <div className="text-3xl mb-1">📜</div>
                <span>History</span>
              </Button>
            </motion.div>

            {/* Guidelines */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="w-full h-20 flex-col rounded-xl border-2">
                <div className="text-3xl mb-1">📘</div>
                <span>Guide</span>
              </Button>
            </motion.div>

            {/* Support */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="w-full h-20 flex-col rounded-xl border-2">
                <div className="text-3xl mb-1">☎️</div>
                <span>Help</span>
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}